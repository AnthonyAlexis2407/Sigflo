import json
import asyncio
from datetime import datetime, timezone
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, text, func, and_
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

from app.db.session import get_db, SessionLocal
from app.models.flota import UnidadVehicular, DispositivoIoT
from app.models.analitica import AlertaPredictiva
from app.models.operaciones import EventoParadaNoPlanificada
from app.ml.predictor import predictor_global

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in list(self.active_connections):
            try:
                await connection.send_text(message)
            except Exception:
                self.disconnect(connection)

manager = ConnectionManager()

# Telemetry ingestion schema for onboard IoT hardware & sensors
class SensorTelemetryIngest(BaseModel):
    codigo_dispositivo: Optional[str] = Field(None, description="Código de hardware IoT, ej. IOT-A1-0028")
    mac_address: Optional[str] = Field(None, description="Dirección MAC física del dispositivo IoT")
    placa: Optional[str] = Field(None, description="Placa del vehículo vinculado, ej. D4F-302")
    lat: float = Field(..., description="Latitud GPS WGS-84")
    lng: float = Field(..., description="Longitud GPS WGS-84")
    velocidad_kmh: float = Field(0.0, description="Velocidad actual en km/h")
    rpm: int = Field(0, description="Revoluciones por minuto del motor")
    temperatura_motor_c: float = Field(85.0, description="Temperatura de refrigerante/motor en °C")
    presion_aceite_psi: float = Field(45.0, description="Presión de circuito de lubricación en PSI")
    vibracion_rms_g: float = Field(1.2, description="Vibración RMS triaxial en g")
    nivel_combustible_pct: float = Field(80.0, description="Nivel de combustible en %")
    odometro_km: Optional[float] = Field(None, description="Lectura odómetro acumulado en km")
    offline_sync: bool = Field(False, description="Indica si es un lote sincronizado post-zona sin cobertura")
    timestamp: Optional[datetime] = Field(None, description="Marca temporal del muestreo (UTC)")

@router.post("/ingesta")
@router.post("/sensores/ingesta")
async def ingest_sensor_telemetry(payload: SensorTelemetryIngest, db: AsyncSession = Depends(get_db)):
    """
    RF-028 & RF-029: Ingesta de telemetría CAN Bus y GPS desde sensores IoT a bordo.
    - Persiste en telemetria_can_bus con geometría espacial PostGIS.
    - Actualiza cinemática y odómetro de la unidad vehicular.
    - Evalúa en tiempo real umbrales críticos de degradación (Machine Learning PdM).
    - Evalúa geocerca de paradas no autorizadas (RN-FISC-001).
    - Notifica a clientes conectados vía WebSocket en tiempo real.
    """
    ts = payload.timestamp or datetime.now(timezone.utc)
    
    # 1. Resolver el dispositivo y la unidad vehicular
    dispositivo = None
    if payload.mac_address:
        res = await db.execute(select(DispositivoIoT).where(DispositivoIoT.mac_address == payload.mac_address.strip()))
        dispositivo = res.scalars().first()
    elif payload.codigo_dispositivo:
        res = await db.execute(select(DispositivoIoT).where(DispositivoIoT.codigo == payload.codigo_dispositivo.strip()))
        dispositivo = res.scalars().first()
        
    unidad = None
    if dispositivo and dispositivo.id_unidad:
        res_u = await db.execute(select(UnidadVehicular).where(UnidadVehicular.id_unidad == dispositivo.id_unidad))
        unidad = res_u.scalars().first()
    elif payload.placa:
        res_u = await db.execute(select(UnidadVehicular).where(UnidadVehicular.placa == payload.placa.strip()))
        unidad = res_u.scalars().first()
        
    if not unidad:
        # Fallback a la primera unidad activa si no se especificó
        res_fallback = await db.execute(select(UnidadVehicular).where(UnidadVehicular.activo == True))
        unidad = res_fallback.scalars().first()
        if not unidad:
            raise HTTPException(status_code=404, detail="No se encontró unidad vehicular vinculada a este sensor.")

    # Si encontramos unidad pero no dispositivo, buscar el dispositivo de la unidad
    if not dispositivo and unidad:
        res_d = await db.execute(select(DispositivoIoT).where(DispositivoIoT.id_unidad == unidad.id_unidad))
        dispositivo = res_d.scalars().first()

    dev_id = dispositivo.id_dispositivo if dispositivo else None

    # 2. Insertar en tabla histórica telemetria_can_bus con geometría PostGIS
    if dev_id:
        await db.execute(text("""
            INSERT INTO telemetria_can_bus (
                id_dispositivo, fecha_hora, velocidad_kmh, rpm,
                temperatura_motor_c, presion_aceite_psi, nivel_combustible_pct,
                vibracion_rms_g, lat, lng, geom_posicion, offline_sync
            ) VALUES (
                :did, :fecha, :vel, :rpm,
                :temp, :pres, :comb,
                :vib, :lat, :lng, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326), :off
            );
        """), {
            "did": dev_id, "fecha": ts, "vel": payload.velocidad_kmh, "rpm": payload.rpm,
            "temp": payload.temperatura_motor_c, "pres": payload.presion_aceite_psi,
            "comb": payload.nivel_combustible_pct, "vib": payload.vibracion_rms_g,
            "lat": payload.lat, "lng": payload.lng, "off": payload.offline_sync
        })

    # 3. Evaluar severidad predictiva y actualizar estado cinemático de la unidad
    payload_dict = payload.model_dump()
    payload_dict['placa'] = unidad.placa
    payload_dict['fecha_hora'] = ts.strftime('%Y-%m-%d %H:%M:%S')
    
    ml_res = predictor_global.predict(payload_dict)
    severidad = ml_res["severidad"]

    unidad.lat = payload.lat
    unidad.lng = payload.lng
    unidad.velocidad_kmh = payload.velocidad_kmh
    unidad.rpm = payload.rpm
    unidad.temperatura_c = payload.temperatura_motor_c
    unidad.vibracion_rms = payload.vibracion_rms_g
    unidad.nivel_severidad = severidad
    
    # Monotonía de odómetro (RN-ACT-003)
    if payload.odometro_km and payload.odometro_km > unidad.kilometraje_actual:
        unidad.kilometraje_actual = payload.odometro_km

    # 4. Si la condición es CRÍTICA, verificar o generar alerta predictiva
    alerta_generada = None
    if severidad == "CRITICO":
        res_alr = await db.execute(
            select(AlertaPredictiva).where(
                and_(
                    AlertaPredictiva.placa == unidad.placa,
                    AlertaPredictiva.estado == "ACTIVA"
                )
            )
        )
        alerta_existente = res_alr.scalars().first()
        if not alerta_existente:
            codigo_alr = f"ALR-{datetime.now().strftime('%Y%m%d-%H%M')}-{unidad.placa}"
            shap_json = ml_res["top_shap"]  # lista JSON (columna jsonb)
            nueva_alerta = AlertaPredictiva(
                codigo_alerta=codigo_alr,
                placa=unidad.placa,
                subsistema=ml_res["subsistema"],
                severidad="CRITICA",
                probabilidad_falla=ml_res["probabilidad"],
                rul_horas=ml_res["rul_horas"],
                descripcion=f"Anomalía predictiva ({ml_res['probabilidad']*100:.1f}% prob). Temp: {payload.temperatura_motor_c:.1f}°C, Vib: {payload.vibracion_rms_g:.2f}g",
                diagnostico_explicativo=ml_res["diagnostico"],
                top_variables_shap=shap_json,
                lat=payload.lat,
                lng=payload.lng,
                ubicacion_texto=f"km aprox Carretera Central ({payload.lat:.3f}, {payload.lng:.3f})",
                estado="ACTIVA"
            )
            db.add(nueva_alerta)
            alerta_generada = codigo_alr

    # 5. Evaluar parada no autorizada si velocidad < 5 km/h
    evento_parada_generado = None
    if payload.velocidad_kmh < 5.0:
        # Verificar si está fuera de toda parada autorizada con tolerancia geográfica
        chk_parada = await db.execute(text("""
            SELECT id_parada, nombre_parada 
            FROM paradas_autorizadas
            WHERE ST_DWithin(
                geom_punto::geography,
                ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
                radio_tolerancia_metros
            )
            LIMIT 1;
        """), {"lat": payload.lat, "lng": payload.lng})
        parada_cercana = chk_parada.first()
        
        # Si está detenido fuera de parada autorizada
        if not parada_cercana and unidad.estado_operativo == "EN_RUTA":
            # Verificar si ya existe evento pendiente reciente para esta placa
            res_evt = await db.execute(
                select(EventoParadaNoPlanificada).where(
                    and_(
                        EventoParadaNoPlanificada.placa == unidad.placa,
                        EventoParadaNoPlanificada.estado_validacion == "Pendiente"
                    )
                )
            )
            if not res_evt.scalars().first():
                codigo_evt = f"PNP-{datetime.now().strftime('%Y%m%d-%H%M')}-{unidad.placa}"
                nuevo_evt = EventoParadaNoPlanificada(
                    codigo_evento=codigo_evt,
                    placa=unidad.placa,
                    conductor_nombre=unidad.conductor_titular or "Conductor en ruta",
                    fecha_hora=ts,
                    duracion_minutos=5,
                    ubicacion=f"Carretera Central km ({payload.lat:.4f}, {payload.lng:.4f})",
                    lat=payload.lat,
                    lng=payload.lng,
                    motivo="Detención cinemática no autorizada (RN-FISC-001)",
                    estado_validacion="Pendiente",
                    audio_alerta_emitida=True
                )
                db.add(nuevo_evt)
                evento_parada_generado = codigo_evt

    await db.commit()

    # 6. Notificar a clientes WebSocket en tiempo real
    ws_payload = {
        "type": "FLEET_UPDATE",
        "timestamp": ts.isoformat(),
        "unidades": [
            {
                "placa": unidad.placa,
                "lat": unidad.lat,
                "lng": unidad.lng,
                "velocidad_kmh": unidad.velocidad_kmh,
                "rpm": unidad.rpm,
                "temperatura_c": unidad.temperatura_c,
                "vibracion_rms": unidad.vibracion_rms,
                "presion_aceite_psi": payload.presion_aceite_psi,
                "nivel_combustible_pct": payload.nivel_combustible_pct,
                "severidad": unidad.nivel_severidad,
                "estado": unidad.estado_operativo,
                "alerta": alerta_generada,
                "parada_no_planificada": evento_parada_generado
            }
        ]
    }
    await manager.broadcast(json.dumps(ws_payload))

    return {
        "status": "success",
        "mensaje": "Muestra telemétrica procesada y sincronizada exitosamente.",
        "unidad": unidad.placa,
        "nivel_severidad": unidad.nivel_severidad,
        "alerta_predictiva": alerta_generada,
        "evento_parada": evento_parada_generado
    }

@router.get("/historial/{placa}")
async def get_telemetria_historial(
    placa: str,
    desde: Optional[datetime] = None,
    hasta: Optional[datetime] = None,
    limit: int = Query(100, ge=1, le=1000),
    db: AsyncSession = Depends(get_db)
):
    """
    Retorna la serie temporal de telemetría CAN Bus y GPS registrada por sensores
    para una unidad específica, con soporte para filtrado por fecha.
    """
    # Encontrar la unidad y su dispositivo
    res_u = await db.execute(select(UnidadVehicular).where(UnidadVehicular.placa == placa))
    unidad = res_u.scalars().first()
    if not unidad:
        raise HTTPException(status_code=404, detail="Unidad vehicular no encontrada.")

    query = """
        SELECT t.fecha_hora, t.velocidad_kmh, t.rpm, t.temperatura_motor_c,
               t.presion_aceite_psi, t.vibracion_rms_g, t.nivel_combustible_pct,
               t.lat, t.lng, t.offline_sync
        FROM telemetria_can_bus t
        JOIN dispositivos_iot d ON t.id_dispositivo = d.id_dispositivo
        WHERE d.id_unidad = :uid
    """
    params: Dict[str, Any] = {"uid": unidad.id_unidad, "lim": limit}

    if desde:
        query += " AND t.fecha_hora >= :desde"
        params["desde"] = desde
    if hasta:
        query += " AND t.fecha_hora <= :hasta"
        params["hasta"] = hasta

    query += " ORDER BY t.fecha_hora ASC LIMIT :lim;"

    res = await db.execute(text(query), params)
    rows = res.fetchall()

    return [
        {
            "fecha_hora": r[0].isoformat() if r[0] else None,
            "velocidad_kmh": float(r[1] or 0),
            "rpm": int(r[2] or 0),
            "temperatura_motor_c": float(r[3] or 0),
            "presion_aceite_psi": float(r[4] or 0),
            "vibracion_rms_g": float(r[5] or 0),
            "nivel_combustible_pct": float(r[6] or 0),
            "lat": float(r[7] or 0),
            "lng": float(r[8] or 0),
            "offline_sync": bool(r[9])
        }
        for r in rows
    ]

@router.get("/resumen")
async def get_resumen(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UnidadVehicular).where(UnidadVehicular.activo == True))
    unidades = result.scalars().all()
    
    total = len(unidades)
    en_ruta = len([u for u in unidades if u.estado_operativo == "EN_RUTA"])
    en_taller = len([u for u in unidades if u.estado_operativo == "MANTENIMIENTO"])
    criticas = len([u for u in unidades if u.nivel_severidad == "CRITICO"])
    
    return {
        "total_unidades": total,
        "en_ruta": en_ruta,
        "en_taller": en_taller,
        "alertas_criticas": criticas,
        "disponibilidad_pct": round(((total - en_taller) / total * 100) if total else 0, 1)
    }

@router.get("/unidad/{placa}")
async def get_telemetria_unidad(placa: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(UnidadVehicular).where(UnidadVehicular.placa == placa))
    unidad = result.scalars().first()
    if not unidad:
        return {
            "placa": placa,
            "velocidad_kmh": 0.0,
            "rpm": 0,
            "temperatura_c": 80.0,
            "vibracion_rms": 1.5,
            "presion_aceite_psi": 45.0,
            "nivel_severidad": "NORMAL"
        }
    return {
        "placa": unidad.placa,
        "marca": unidad.marca,
        "modelo": unidad.modelo,
        "velocidad_kmh": unidad.velocidad_kmh,
        "rpm": unidad.rpm,
        "temperatura_c": unidad.temperatura_c,
        "vibracion_rms": unidad.vibracion_rms,
        "presion_aceite_psi": 48.2,
        "lat": unidad.lat,
        "lng": unidad.lng,
        "nivel_severidad": unidad.nivel_severidad,
        "estado_operativo": unidad.estado_operativo
    }

@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        # Send initial state
        async with SessionLocal() as db:
            result = await db.execute(select(UnidadVehicular).where(UnidadVehicular.activo == True))
            unidades = result.scalars().all()
            initial_payload = {
                "type": "FLEET_UPDATE",
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "unidades": [
                    {
                        "placa": u.placa,
                        "lat": u.lat,
                        "lng": u.lng,
                        "velocidad_kmh": u.velocidad_kmh,
                        "rpm": u.rpm,
                        "temperatura_c": u.temperatura_c,
                        "vibracion_rms": u.vibracion_rms,
                        "severidad": u.nivel_severidad,
                        "estado": u.estado_operativo
                    }
                    for u in unidades
                ]
            }
            await websocket.send_text(json.dumps(initial_payload))

        while True:
            # Receive client ping or telemetry frame
            data = await websocket.receive_text()
            try:
                msg = json.loads(data)
                # Broadcast incoming sensor frame if from client simulator
                if msg.get("type") == "SENSOR_FRAME":
                    await manager.broadcast(json.dumps(msg))
            except Exception:
                pass
    except WebSocketDisconnect:
        manager.disconnect(websocket)
