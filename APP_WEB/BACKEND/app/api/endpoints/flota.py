import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, text
from typing import List

from app.db.session import get_db
from app.models.flota import UnidadVehicular, DispositivoIoT, Conductor
from app.schemas.flota import (
    UnidadVehicular as UnidadSchema,
    UnidadVehicularCreate,
    UnidadVehicularUpdate,
    DispositivoIoT as DispositivoSchema,
    DispositivoIoTCreate,
    Conductor as ConductorSchema,
    VincularDispositivoRequest,
    DesvincularDispositivoRequest,
    AsignarConductoresRequest
)

router = APIRouter()

@router.get("/unidades", response_model=List[UnidadSchema])
async def read_unidades(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UnidadVehicular).offset(skip).limit(limit))
    return result.scalars().all()

@router.get("/unidades/{id_or_placa}", response_model=UnidadSchema)
async def read_unidad(id_or_placa: str, db: AsyncSession = Depends(get_db)):
    # Check if id_or_placa is UUID or Placa
    try:
        val_uuid = uuid.UUID(id_or_placa)
        query = select(UnidadVehicular).where(UnidadVehicular.id_unidad == val_uuid)
    except ValueError:
        query = select(UnidadVehicular).where(UnidadVehicular.placa == id_or_placa)
    
    result = await db.execute(query)
    unidad = result.scalars().first()
    if not unidad:
        raise HTTPException(status_code=404, detail="Unidad vehicular no encontrada")
    return unidad

@router.put("/unidades/{id_or_placa}", response_model=UnidadSchema)
async def update_unidad(id_or_placa: str, obj_in: UnidadVehicularUpdate, db: AsyncSession = Depends(get_db)):
    try:
        val_uuid = uuid.UUID(id_or_placa)
        query = select(UnidadVehicular).where(UnidadVehicular.id_unidad == val_uuid)
    except ValueError:
        query = select(UnidadVehicular).where(UnidadVehicular.placa == id_or_placa)
    
    result = await db.execute(query)
    unidad = result.scalars().first()
    if not unidad:
        raise HTTPException(status_code=404, detail="Unidad vehicular no encontrada")
    
    # RN-ACT-003: Monotonía No Decreciente del Odómetro Vehicular
    if obj_in.kilometraje_actual is not None:
        if obj_in.kilometraje_actual < unidad.kilometraje_actual:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=f"RN-ACT-003: El odómetro no puede ser inferior al último valor registrado ({unidad.kilometraje_actual} km)."
            )
            
    update_data = obj_in.model_dump(exclude_unset=True)
    # RN-ACT-004: Inmutabilidad del Identificador de Chasis (VIN)
    update_data.pop("vin", None)
    
    for field, value in update_data.items():
        setattr(unidad, field, value)
    
    await db.commit()
    await db.refresh(unidad)
    return unidad

@router.post("/unidades", response_model=UnidadSchema)
async def create_unidad(unidad_in: UnidadVehicularCreate, db: AsyncSession = Depends(get_db)):
    # Verify uniqueness of plate and VIN (RF-018 y RF-019)
    res = await db.execute(select(UnidadVehicular).where((UnidadVehicular.placa == unidad_in.placa) | (UnidadVehicular.vin == unidad_in.vin)))
    if res.scalars().first():
        raise HTTPException(status_code=400, detail="La placa o número VIN ya se encuentra registrado.")
    
    db_obj = UnidadVehicular(**unidad_in.model_dump())
    db.add(db_obj)
    await db.commit()
    await db.refresh(db_obj)
    return db_obj

@router.get("/iot", response_model=List[DispositivoSchema])
async def read_dispositivos(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(DispositivoIoT).offset(skip).limit(limit))
    return result.scalars().all()

@router.post("/iot", response_model=DispositivoSchema)
async def create_dispositivo(iot_in: DispositivoIoTCreate, db: AsyncSession = Depends(get_db)):
    # RF-026: Validar unicidad de MAC
    res = await db.execute(select(DispositivoIoT).where(DispositivoIoT.mac_address == iot_in.mac_address))
    if res.scalars().first():
        raise HTTPException(status_code=400, detail="La dirección MAC ya se encuentra registrada.")
    
    # RN-ACT-001: Cardinalidad Estricta Vehículo-Dispositivo IoT (1:1)
    if iot_in.id_unidad is not None:
        res_unidad = await db.execute(select(DispositivoIoT).where(DispositivoIoT.id_unidad == iot_in.id_unidad))
        if res_unidad.scalars().first():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="RN-ACT-001: La unidad vehicular ya cuenta con un dispositivo IoT activo vinculado."
            )
            
    db_obj = DispositivoIoT(**iot_in.model_dump(), estado_conexion=True)
    db.add(db_obj)
    await db.commit()
    await db.refresh(db_obj)
    return db_obj

@router.get("/conductores", response_model=List[ConductorSchema])
async def read_conductores(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Conductor))
    return result.scalars().all()

@router.post("/iot/{id_dispositivo}/vincular")
async def vincular_dispositivo(
    id_dispositivo: uuid.UUID,
    payload: VincularDispositivoRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    RN-ACT-001: Vincula un dispositivo IoT a una unidad vehicular mediante sp_vincular_dispositivo_iot
    """
    try:
        res = await db.execute(
            text("SELECT exito, mensaje FROM fn_vincular_dispositivo_iot(:id_unidad, :id_dispositivo, :usuario_admin)"),
            {
                "id_unidad": payload.id_unidad,
                "id_dispositivo": id_dispositivo,
                "usuario_admin": payload.usuario_admin or "Administrador"
            }
        )
        row = res.mappings().first()
        await db.commit()
        if not row or not row["exito"]:
            raise HTTPException(status_code=400, detail=row["mensaje"] if row else "Error al vincular dispositivo")
        return {"exito": True, "mensaje": row["mensaje"]}
    except HTTPException:
        raise
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Error en stored procedure: {str(e)}")

@router.post("/unidades/{id_unidad}/desvincular-iot")
async def desvincular_dispositivo(
    id_unidad: uuid.UUID,
    payload: DesvincularDispositivoRequest = DesvincularDispositivoRequest(),
    db: AsyncSession = Depends(get_db)
):
    """
    Desvincula el dispositivo IoT actualmente asignado a una unidad mediante sp_desvincular_dispositivo_iot
    """
    try:
        res = await db.execute(
            text("SELECT exito, mensaje FROM fn_desvincular_dispositivo_iot(:id_unidad, :usuario_admin, :motivo)"),
            {
                "id_unidad": id_unidad,
                "usuario_admin": payload.usuario_admin or "Administrador",
                "motivo": payload.motivo or "Desvinculación solicitada"
            }
        )
        row = res.mappings().first()
        await db.commit()
        if not row or not row["exito"]:
            raise HTTPException(status_code=400, detail=row["mensaje"] if row else "Error al desvincular dispositivo")
        return {"exito": True, "mensaje": row["mensaje"]}
    except HTTPException:
        raise
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Error en stored procedure: {str(e)}")

@router.post("/unidades/{id_unidad}/asignar-conductores")
async def asignar_conductores(
    id_unidad: uuid.UUID,
    payload: AsignarConductoresRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Asigna conductor titular y relevo a una unidad validando licencias y vigencia mediante sp_asignar_conductores_unidad
    """
    try:
        res = await db.execute(
            text("SELECT exito, mensaje FROM fn_asignar_conductores_unidad(:id_unidad, :id_titular, :id_relevo, :usuario)"),
            {
                "id_unidad": id_unidad,
                "id_titular": payload.id_conductor_titular,
                "id_relevo": payload.id_conductor_relevo,
                "usuario": payload.usuario_coordinador or "Coordinador de Operaciones"
            }
        )
        row = res.mappings().first()
        await db.commit()
        if not row or not row["exito"]:
            raise HTTPException(status_code=400, detail=row["mensaje"] if row else "Error al asignar conductores")
        return {"exito": True, "mensaje": row["mensaje"]}
    except HTTPException:
        raise
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Error en stored procedure: {str(e)}")

