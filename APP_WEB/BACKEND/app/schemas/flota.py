from pydantic import BaseModel, Field, ConfigDict
import uuid
from typing import Optional
from datetime import date

class ConductorBase(BaseModel):
    nombre_completo: str
    numero_licencia: str = Field(..., max_length=50)
    categoria_licencia: Optional[str] = "A-IIIC"
    fecha_vencimiento_licencia: Optional[date] = None

class ConductorCreate(ConductorBase):
    id_usuario: Optional[uuid.UUID] = None

class Conductor(ConductorBase):
    id_conductor: uuid.UUID
    id_usuario: Optional[uuid.UUID] = None
    model_config = ConfigDict(from_attributes=True)

class UnidadVehicularBase(BaseModel):
    placa: str = Field(..., max_length=20)
    vin: str = Field(..., max_length=50)
    marca: Optional[str] = "Volvo"
    modelo: Optional[str] = "B420R"
    anio_fabricacion: Optional[int] = 2023
    numero_motor: Optional[str] = ""
    tipo_combustible: Optional[str] = "Diésel B5"
    capacidad_asientos: Optional[int] = 50
    configuracion: Optional[str] = "Bus dos pisos"
    capacidad_tanque_gal: Optional[float] = 130.0
    estado_operativo: Optional[str] = "OPERATIVO"
    conductor_titular: Optional[str] = ""
    conductor_relevo: Optional[str] = ""

class UnidadVehicularCreate(UnidadVehicularBase):
    kilometraje_actual: Optional[float] = 0.0

class UnidadVehicularUpdate(BaseModel):
    # RN-ACT-004: El DTO de actualización técnica excluye 'vin' para proteger su inmutabilidad
    placa: Optional[str] = None
    marca: Optional[str] = None
    modelo: Optional[str] = None
    anio_fabricacion: Optional[int] = None
    numero_motor: Optional[str] = None
    tipo_combustible: Optional[str] = None
    capacidad_asientos: Optional[int] = None
    configuracion: Optional[str] = None
    capacidad_tanque_gal: Optional[float] = None
    kilometraje_actual: Optional[float] = None
    estado_operativo: Optional[str] = None
    conductor_titular: Optional[str] = None
    conductor_relevo: Optional[str] = None

class DispositivoIoTBase(BaseModel):
    codigo: Optional[str] = ""
    mac_address: str = Field(..., max_length=17)
    topic_mqtt: Optional[str] = "sigflo/telemetria"
    frecuencia_muestreo_hz: Optional[int] = 10
    firmware_version: Optional[str] = "v1.2.4"

class DispositivoIoTCreate(DispositivoIoTBase):
    id_unidad: Optional[uuid.UUID] = None

class DispositivoIoT(DispositivoIoTBase):
    id_dispositivo: uuid.UUID
    id_unidad: Optional[uuid.UUID] = None
    estado_conexion: bool
    model_config = ConfigDict(from_attributes=True)

class UnidadVehicular(UnidadVehicularBase):
    id_unidad: uuid.UUID
    kilometraje_actual: float
    lat: float
    lng: float
    velocidad_kmh: float
    rpm: int
    temperatura_c: float
    vibracion_rms: float
    nivel_severidad: str
    dispositivo_iot: Optional[DispositivoIoT] = None
    model_config = ConfigDict(from_attributes=True)

class VincularDispositivoRequest(BaseModel):
    id_unidad: uuid.UUID
    usuario_admin: Optional[str] = "Administrador"

class DesvincularDispositivoRequest(BaseModel):
    usuario_admin: Optional[str] = "Administrador"
    motivo: Optional[str] = "Mantenimiento preventivo de equipo"

class AsignarConductoresRequest(BaseModel):
    id_conductor_titular: uuid.UUID
    id_conductor_relevo: Optional[uuid.UUID] = None
    usuario_coordinador: Optional[str] = "Coordinador de Operaciones"

