from pydantic import BaseModel, ConfigDict
import uuid
from typing import Optional
from datetime import datetime

class OrdenTrabajoBase(BaseModel):
    numero_ot: str
    placa: str
    tipo_mantenimiento: str
    sistema_afectado: Optional[str] = "Transmisión"
    descripcion_falla: str
    prioridad: Optional[str] = "Media"
    estado: Optional[str] = "En taller"
    tecnico_asignado: Optional[str] = ""
    taller_asignado: Optional[str] = ""
    diagnostico_real: Optional[str] = ""
    calificacion_predictiva: Optional[str] = "Verdadero positivo"
    costo_repuestos_pen: Optional[float] = 0.0
    costo_mano_obra_pen: Optional[float] = 0.0
    horas_inactividad: Optional[float] = 0.0

class OrdenTrabajoCreate(OrdenTrabajoBase):
    pass

class OrdenTrabajoUpdate(BaseModel):
    estado: Optional[str] = None
    diagnostico_real: Optional[str] = None
    calificacion_predictiva: Optional[str] = None
    costo_repuestos_pen: Optional[float] = None
    costo_mano_obra_pen: Optional[float] = None
    horas_inactividad: Optional[float] = None
    fecha_cierre: Optional[datetime] = None

class OrdenTrabajo(OrdenTrabajoBase):
    id_orden: uuid.UUID
    fecha_creacion: datetime
    fecha_cierre: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

class EventoParadaBase(BaseModel):
    codigo_evento: str
    placa: str
    conductor_nombre: Optional[str] = ""
    duracion_minutos: Optional[int] = 15
    ubicacion: Optional[str] = ""
    lat: Optional[float] = -11.85
    lng: Optional[float] = -76.45
    motivo: Optional[str] = "Falla mecánica"
    justificacion_conductor: Optional[str] = None
    estado_validacion: Optional[str] = "Pendiente"

class EventoParadaCreate(EventoParadaBase):
    pass

class EventoParadaValidar(BaseModel):
    estado_validacion: str # Justificada, Injustificada
    motivo_rechazo: Optional[str] = None

class EventoParada(EventoParadaBase):
    id_evento: uuid.UUID
    fecha_hora: datetime
    model_config = ConfigDict(from_attributes=True)
