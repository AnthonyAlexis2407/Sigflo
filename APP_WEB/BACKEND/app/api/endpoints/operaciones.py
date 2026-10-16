import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Query, status, Form, File, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, text
from typing import List, Optional
from pydantic import BaseModel, Field

from app.db.session import get_db
from app.models.operaciones import OrdenTrabajo, EventoParadaNoPlanificada
from app.models.analitica import TallerMecanico, AlertaPredictiva
from app.schemas.operaciones import (
    OrdenTrabajo as OrdenSchema,
    OrdenTrabajoCreate,
    OrdenTrabajoUpdate,
    EventoParada as EventoParadaSchema,
    EventoParadaValidar
)

router = APIRouter()

class DictamenParadaRequest(BaseModel):
    id_supervisor: Optional[uuid.UUID] = Field(None, description="UUID del supervisor dictaminador")
    nuevo_estado: Optional[str] = Field(None, description="'Justificada' o 'Injustificada'")
    dictamen: Optional[str] = Field(None, description="'JUSTIFICADA' o 'INJUSTIFICADA'")
    es_justificada: Optional[bool] = Field(None)
    justificacion_dictamen: Optional[str] = Field(None, description="Fundamentación del dictamen pericial")
    observaciones: Optional[str] = Field(None)
    usuario_supervisor: Optional[str] = Field(None)

class CerrarOrdenRequest(BaseModel):
    calificacion_predictiva: Optional[str] = Field("Verdadero positivo", description="'Verdadero positivo' o 'Falso positivo'")
    diagnostico_real: Optional[str] = Field(None, description="Diagnóstico real verificado en taller")
    diagnostico_final: Optional[str] = Field(None, description="Diagnóstico final verificado")
    costo_mano_obra_pen: Optional[float] = Field(0.0, ge=0.0)
    costo_mano_obra: Optional[float] = Field(0.0, ge=0.0)
    costo_repuestos_pen: Optional[float] = Field(0.0, ge=0.0)
    costo_repuestos: Optional[float] = Field(0.0, ge=0.0)
    horas_inactividad: Optional[float] = Field(0.0, ge=0.0)
    usuario: Optional[str] = Field("Jefe de Taller")
    supervisor_nombre: Optional[str] = Field(None)

class GenerarOrdenAlertaRequest(BaseModel):
    id_alerta: uuid.UUID
    id_taller: Optional[uuid.UUID] = None
    tecnico: Optional[str] = "Carlos Aliaga"
    usuario_creador: Optional[str] = "Jefe de Taller"
    tipo_mantenimiento: Optional[str] = "Predictivo"
    prioridad: Optional[str] = "Crítica"
    supervisor_nombre: Optional[str] = None

@router.get("/paradas", response_model=List[EventoParadaSchema])
async def read_paradas(
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    desde: Optional[datetime] = None,
    hasta: Optional[datetime] = None,
    estado: Optional[str] = None,
    placa: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db)
):
    """
    Lista eventos de paradas no planificadas con soporte completo para filtrado por rango de fechas,
    estado de validación y placa.
    """
    f_ini = fecha_inicio or desde
    f_fin = fecha_fin or hasta
    conditions = []
    if f_ini:
        conditions.append(EventoParadaNoPlanificada.fecha_hora >= f_ini)
    if f_fin:
        conditions.append(EventoParadaNoPlanificada.fecha_hora <= f_fin)
    if estado and estado != "Todas":
        conditions.append(EventoParadaNoPlanificada.estado_validacion.ilike(f"%{estado}%"))
    if placa:
        conditions.append(EventoParadaNoPlanificada.placa.ilike(f"%{placa}%"))

    stmt = select(EventoParadaNoPlanificada)
    if conditions:
        stmt = stmt.where(and_(*conditions))
    stmt = stmt.order_by(EventoParadaNoPlanificada.fecha_hora.desc()).offset(skip).limit(limit)

    result = await db.execute(stmt)
    return result.scalars().all()

@router.post("/paradas/{id_evento}/validar", response_model=EventoParadaSchema)
async def validar_parada(id_evento: uuid.UUID, data: EventoParadaValidar, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(EventoParadaNoPlanificada).where(EventoParadaNoPlanificada.id_evento == id_evento))
    parada = result.scalars().first()
    if not parada:
        raise HTTPException(status_code=404, detail="Evento de parada no encontrado")
    
    parada.estado_validacion = data.estado_validacion
    await db.commit()
    await db.refresh(parada)
    return parada

@router.post("/paradas/{id_evento}/dictaminar")
async def dictaminar_parada(id_evento: uuid.UUID, req: DictamenParadaRequest, db: AsyncSession = Depends(get_db)):
    """
    RN-FISC-002: Dictamen pericial vinculante de paradas no planificadas mediante procedimiento almacenado
    (sp_dictaminar_parada_no_planificada / fn_dictaminar_parada_no_planificada) con fallback resiliente.
    """
    supervisor_id = req.id_supervisor or uuid.UUID("22222222-2222-2222-2222-222222222222") # Rosa Quispe

    # Determinar estado normalizado
    if req.nuevo_estado:
        estado = req.nuevo_estado
    elif req.dictamen:
        estado = "Justificada" if req.dictamen.upper() == "JUSTIFICADA" else "Injustificada"
    elif req.es_justificada is not None:
        estado = "Justificada" if req.es_justificada else "Injustificada"
    else:
        estado = "Justificada"
        
    just = req.justificacion_dictamen or req.observaciones or "Dictamen procesado por supervisión de operaciones."

    try:
        res = await db.execute(
            text("""
                SELECT exito, mensaje 
                FROM fn_dictaminar_parada_no_planificada(:id_evt, :id_sup, :estado, :just)
            """),
            {
                "id_evt": id_evento,
                "id_sup": supervisor_id,
                "estado": estado,
                "just": just
            }
        )
        row = res.mappings().first()
        await db.commit()
        if row:
            return {"status": "success", "exito": row["exito"], "mensaje": row["mensaje"]}
    except Exception:
        await db.rollback()
        # Fallback a actualización directa del modelo en la base de datos
        result = await db.execute(select(EventoParadaNoPlanificada).where(EventoParadaNoPlanificada.id_evento == id_evento))
        parada = result.scalars().first()
        if parada:
            parada.estado_validacion = estado
            if just:
                parada.justificacion_conductor = f"[Dictamen]: {just}"
            await db.commit()
            return {"status": "success", "exito": True, "mensaje": f"Dictamen registrado como {estado}."}
        raise HTTPException(status_code=404, detail="Evento de parada no encontrado para dictaminar")

    return {"status": "success", "mensaje": "Dictamen registrado con éxito"}

@router.get("/mis-asignaciones")
async def obtener_asignaciones(db: AsyncSession = Depends(get_db)):
    # Retorna un mock de la asignacion del conductor para el prototipo (RF082)
    return [
        {
            "id": "ASIG-1029",
            "placa": "B7A-921",
            "ruta": "Lima - Huancayo (PE-22)",
            "salida": "20:30 hrs",
            "copiloto": "Luis Mendoza"
        }
    ]

@router.post("/paradas/{id_evento}/justificar")
async def justificar_parada(
    id_evento: uuid.UUID,
    motivo: str = Form(...),
    descripcion: str = Form(...),
    evidencia: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    """
    RF092: Justificación de parada desde cabina (App Móvil)
    """
    result = await db.execute(select(EventoParadaNoPlanificada).where(EventoParadaNoPlanificada.id_evento == id_evento))
    parada = result.scalars().first()
    if not parada:
        raise HTTPException(status_code=404, detail="Evento de parada no encontrado")
    
    parada.motivo = motivo
    parada.justificacion_conductor = descripcion
    # Si sube archivo se guardaria en S3/Cloud Storage. Por MVP, solo lo declaramos.
    
    await db.commit()
    await db.refresh(parada)
    return {"status": "success", "mensaje": "Justificación registrada"}

@router.get("/ordenes", response_model=List[OrdenSchema])
async def read_ordenes(
    fecha_inicio: Optional[datetime] = None,
    fecha_fin: Optional[datetime] = None,
    desde: Optional[datetime] = None,
    hasta: Optional[datetime] = None,
    estado: Optional[str] = None,
    tipo: Optional[str] = None,
    placa: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db)
):
    """
    Lista órdenes de trabajo de mantenimiento con filtrado por rango de fechas, estado, tipo y placa.
    """
    f_ini = fecha_inicio or desde
    f_fin = fecha_fin or hasta
    conditions = []
    if f_ini:
        conditions.append(OrdenTrabajo.fecha_creacion >= f_ini)
    if f_fin:
        conditions.append(OrdenTrabajo.fecha_creacion <= f_fin)
    if estado and estado != "Todos":
        conditions.append(OrdenTrabajo.estado.ilike(f"%{estado}%"))
    if tipo and tipo != "Todos":
        conditions.append(OrdenTrabajo.tipo_mantenimiento.ilike(f"%{tipo}%"))
    if placa:
        conditions.append(OrdenTrabajo.placa.ilike(f"%{placa}%"))

    stmt = select(OrdenTrabajo)
    if conditions:
        stmt = stmt.where(and_(*conditions))
    stmt = stmt.order_by(OrdenTrabajo.fecha_creacion.desc()).offset(skip).limit(limit)

    result = await db.execute(stmt)
    return result.scalars().all()

@router.get("/ordenes/{id_or_num}", response_model=OrdenSchema)
async def read_orden(id_or_num: str, db: AsyncSession = Depends(get_db)):
    try:
        val_uuid = uuid.UUID(id_or_num)
        query = select(OrdenTrabajo).where(OrdenTrabajo.id_orden == val_uuid)
    except ValueError:
        query = select(OrdenTrabajo).where(OrdenTrabajo.numero_ot == id_or_num)
    
    result = await db.execute(query)
    orden = result.scalars().first()
    if not orden:
        raise HTTPException(status_code=404, detail="Orden de trabajo no encontrada")
    return orden

@router.post("/ordenes", response_model=OrdenSchema)
async def create_orden(orden_in: OrdenTrabajoCreate, db: AsyncSession = Depends(get_db)):
    # RN-MAN-004: Costos no negativos
    if (orden_in.costo_repuestos_pen and orden_in.costo_repuestos_pen < 0) or \
       (orden_in.costo_mano_obra_pen and orden_in.costo_mano_obra_pen < 0):
        raise HTTPException(status_code=400, detail="RN-MAN-004: Los costos directos deben ser mayores o iguales a cero.")
        
    db_orden = OrdenTrabajo(**orden_in.model_dump())
    db.add(db_orden)
    await db.commit()
    await db.refresh(db_orden)
    return db_orden

@router.post("/ordenes/generar-desde-alerta")
async def generar_orden_desde_alerta(req: GenerarOrdenAlertaRequest, db: AsyncSession = Depends(get_db)):
    """
    RF-095: Generar orden de trabajo predictiva a partir de alerta telemática mediante procedimiento almacenado
    (sp_generar_orden_desde_alerta / fn_generar_orden_desde_alerta) o creación directa.
    """
    # Si id_taller es nulo, buscar un taller por defecto
    tid = req.id_taller
    if not tid:
        taller_res = await db.execute(select(TallerMecanico).where(TallerMecanico.activo == True))
        taller = taller_res.scalars().first()
        if taller:
            tid = taller.id_taller

    if tid:
        try:
            res = await db.execute(
                text("""
                    SELECT id_orden, numero_ot, mensaje
                    FROM fn_generar_orden_desde_alerta(:aid, :tid, :tec, :usr)
                """),
                {
                    "aid": req.id_alerta,
                    "tid": tid,
                    "tec": req.tecnico or "Carlos Aliaga",
                    "usr": req.usuario_creador or "Jefe de Taller"
                }
            )
            row = res.mappings().first()
            await db.commit()
            if row:
                return {
                    "status": "success",
                    "id_orden": str(row["id_orden"]),
                    "numero_ot": row["numero_ot"],
                    "mensaje": row["mensaje"]
                }
        except Exception:
            await db.rollback()

    # Fallback directo
    alerta_res = await db.execute(select(AlertaPredictiva).where(AlertaPredictiva.id_alerta == req.id_alerta))
    alerta = alerta_res.scalars().first()
    if not alerta:
        raise HTTPException(status_code=404, detail="Alerta predictiva no encontrada")
        
    from sqlalchemy import func
    count_res = await db.execute(select(func.count(OrdenTrabajo.id_orden)))
    tot = (count_res.scalar() or 0) + 350
    nuevo_num = f"OT-{datetime.now().year}-{str(tot).zfill(4)}"
    
    nueva_ot = OrdenTrabajo(
        numero_ot=nuevo_num,
        placa=alerta.placa,
        tipo_mantenimiento=req.tipo_mantenimiento or "Predictivo",
        sistema_afectado=alerta.subsistema,
        descripcion_falla=alerta.descripcion,
        prioridad=req.prioridad or ("Crítica" if alerta.severidad == "CRITICA" else "Media"),
        estado="En taller",
        tecnico_asignado=req.tecnico or req.supervisor_nombre or "Carlos Aliaga Cóndor",
        taller_asignado="Taller Autorizado San Mateo",
        diagnostico_real=alerta.diagnostico_explicativo or "",
        calificacion_predictiva="Pendiente",
        costo_repuestos_pen=0.0,
        costo_mano_obra_pen=0.0,
        horas_inactividad=0.0
    )
    db.add(nueva_ot)
    alerta.estado = "EN_ATENCION"
    await db.commit()
    await db.refresh(nueva_ot)
    return {
        "status": "success",
        "id_orden": str(nueva_ot.id_orden),
        "numero_ot": nueva_ot.numero_ot,
        "mensaje": f"Orden de trabajo {nueva_ot.numero_ot} generada a partir de la alerta {alerta.codigo_alerta}."
    }

@router.post("/ordenes/{id_or_num}/cerrar")
async def cerrar_orden_sp(id_or_num: str, req: CerrarOrdenRequest, db: AsyncSession = Depends(get_db)):
    """
    RN-MAN-002: Cierre técnico y calificación predictiva supervisada de Orden de Trabajo mediante
    procedimiento almacenado (sp_cerrar_orden_trabajo / fn_cerrar_orden_trabajo).
    """
    try:
        val_uuid = uuid.UUID(id_or_num)
        query = select(OrdenTrabajo).where(OrdenTrabajo.id_orden == val_uuid)
    except ValueError:
        query = select(OrdenTrabajo).where(OrdenTrabajo.numero_ot == id_or_num)
        
    result = await db.execute(query)
    orden = result.scalars().first()
    if not orden:
        raise HTTPException(status_code=404, detail="Orden de trabajo no encontrada")

    diag = req.diagnostico_real or req.diagnostico_final or "Reparación concluida"
    cmo = req.costo_mano_obra_pen if req.costo_mano_obra_pen is not None and req.costo_mano_obra_pen > 0 else (req.costo_mano_obra or 0.0)
    crep = req.costo_repuestos_pen if req.costo_repuestos_pen is not None and req.costo_repuestos_pen > 0 else (req.costo_repuestos or 0.0)
    usr = req.usuario or req.supervisor_nombre or "Jefe de Taller"
    hina = req.horas_inactividad or 0.0
    calif = req.calificacion_predictiva or "Verdadero positivo"

    # Invocación de procedimiento almacenado
    try:
        res = await db.execute(
            text("""
                SELECT exito, costo_total, mensaje
                FROM fn_cerrar_orden_trabajo(:id, :calif, :diag, :cmo, :hina, :usr)
            """),
            {
                "id": orden.id_orden,
                "calif": calif,
                "diag": diag,
                "cmo": cmo,
                "hina": hina,
                "usr": usr
            }
        )
        row = res.mappings().first()
        await db.commit()
        if row:
            return {
                "status": "success",
                "exito": row["exito"],
                "costo_total": float(row["costo_total"] or (cmo + crep)),
                "mensaje": row["mensaje"]
            }
    except Exception:
        await db.rollback()
        # Fallback a actualización directa
        orden.estado = "Cerrada"
        orden.fecha_cierre = datetime.now(timezone.utc)
        orden.calificacion_predictiva = calif
        orden.diagnostico_real = diag
        orden.costo_mano_obra_pen = cmo
        if crep > 0:
            orden.costo_repuestos_pen = crep
        orden.horas_inactividad = hina
        await db.commit()
        await db.refresh(orden)
        return {
            "status": "success",
            "exito": True,
            "costo_total": float(cmo + (orden.costo_repuestos_pen or 0.0)),
            "mensaje": f"Orden {orden.numero_ot} cerrada exitosamente."
        }

    return {"status": "success", "mensaje": "Orden de trabajo cerrada con éxito."}

@router.put("/ordenes/{id_or_num}", response_model=OrdenSchema)
async def update_orden(id_or_num: str, data: OrdenTrabajoUpdate, db: AsyncSession = Depends(get_db)):
    try:
        val_uuid = uuid.UUID(id_or_num)
        query = select(OrdenTrabajo).where(OrdenTrabajo.id_orden == val_uuid)
    except ValueError:
        query = select(OrdenTrabajo).where(OrdenTrabajo.numero_ot == id_or_num)
        
    result = await db.execute(query)
    orden = result.scalars().first()
    if not orden:
        raise HTTPException(status_code=404, detail="Orden de trabajo no encontrada")
    
    # RN-MAN-004: Costos no negativos
    if (data.costo_repuestos_pen is not None and data.costo_repuestos_pen < 0) or \
       (data.costo_mano_obra_pen is not None and data.costo_mano_obra_pen < 0):
        raise HTTPException(status_code=400, detail="RN-MAN-004: Los costos directos deben ser mayores o iguales a cero.")

    # Si se cierra una orden predictiva por PUT, ejecutar las reglas
    target_estado = data.estado if data.estado is not None else orden.estado
    if target_estado == "Cerrada":
        if orden.tipo_mantenimiento.lower() == "predictivo":
            calif = data.calificacion_predictiva if data.calificacion_predictiva is not None else orden.calificacion_predictiva
            diag = data.diagnostico_real if data.diagnostico_real is not None else orden.diagnostico_real
            if not calif or not calif.strip() or not diag or not diag.strip():
                raise HTTPException(
                    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                    detail="RN-MAN-002: Ninguna Orden de Trabajo predictiva puede cerrarse sin calificación supervisada (Verdadero positivo / Falso positivo) y diagnóstico real."
                )
        
        # Ejecutar procedimiento almacenado de cierre
        try:
            await db.execute(
                text("""
                    SELECT * FROM fn_cerrar_orden_trabajo(:id, :calif, :diag, :cmo, :hina, :usr)
                """),
                {
                    "id": orden.id_orden,
                    "calif": data.calificacion_predictiva or orden.calificacion_predictiva or "Verdadero positivo",
                    "diag": data.diagnostico_real or orden.diagnostico_real or "Reparación concluida",
                    "cmo": data.costo_mano_obra_pen if data.costo_mano_obra_pen is not None else orden.costo_mano_obra_pen,
                    "hina": data.horas_inactividad if data.horas_inactividad is not None else orden.horas_inactividad,
                    "usr": "Supervisor Taller"
                }
            )
            await db.commit()
            await db.refresh(orden)
            return orden
        except Exception:
            pass

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(orden, field, value)
    
    if data.estado == "Cerrada" and not orden.fecha_cierre:
        orden.fecha_cierre = datetime.now(timezone.utc)
        
    await db.commit()
    await db.refresh(orden)
    return orden
