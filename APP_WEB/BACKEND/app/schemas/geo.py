from pydantic import BaseModel, Field, ConfigDict
import uuid
from typing import Optional, List

class ParadaAutorizadaBase(BaseModel):
    nombre_parada: str = Field(..., max_length=100)
    lat: float
    lng: float
    radio_tolerancia_metros: Optional[float] = 150.0
    tiempo_maximo_minutos: Optional[int] = 15
    tipo_parada: Optional[str] = "AUTORIZADA"

class ParadaAutorizadaCreate(ParadaAutorizadaBase):
    id_ruta: uuid.UUID

class ParadaAutorizada(ParadaAutorizadaBase):
    id_parada: uuid.UUID
    id_ruta: uuid.UUID
    model_config = ConfigDict(from_attributes=True)

class RutaInterprovincialBase(BaseModel):
    nombre_ruta: str = Field(..., max_length=100)
    codigo_ruta: Optional[str] = "PE-22"
    origen: Optional[str] = "Lima (Terminal Plaza Norte)"
    destino: Optional[str] = "Huancayo (Terminal Terrestre)"
    distancia_km: Optional[float] = 305.0
    tiempo_estimado_horas: Optional[float] = 6.5
    ancho_corredor_metros: Optional[float] = 500.0
    geojson_trazado: Optional[str] = "[]"
    estado: Optional[str] = "ACTIVA"

class RutaInterprovincialCreate(RutaInterprovincialBase):
    pass

class RutaInterprovincialUpdate(BaseModel):
    nombre_ruta: Optional[str] = None
    codigo_ruta: Optional[str] = None
    origen: Optional[str] = None
    destino: Optional[str] = None
    distancia_km: Optional[float] = None
    tiempo_estimado_horas: Optional[float] = None
    ancho_corredor_metros: Optional[float] = None
    geojson_trazado: Optional[str] = None
    estado: Optional[str] = None

class RutaInterprovincial(RutaInterprovincialBase):
    id_ruta: uuid.UUID
    paradas: List[ParadaAutorizada] = []
    model_config = ConfigDict(from_attributes=True)
