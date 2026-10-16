from pydantic import BaseModel, ConfigDict
import uuid
from typing import Optional, List, Dict, Any
from datetime import datetime

class ModeloPredictivoBase(BaseModel):
    version: str
    algoritmo: Optional[str] = "LightGBM + Random Survival Forests"
    recall: Optional[float] = 0.91
    precision_score: Optional[float] = 0.78
    f1_score: Optional[float] = 0.84
    auc_roc: Optional[float] = 0.93
    estado: Optional[str] = "Producción"
    hiperparametros: Optional[str] = "{}"
    matriz_confusion: Optional[str] = '{"vp": 42, "fp": 12, "fn": 4, "vn": 182}'

class ModeloPredictivoCreate(ModeloPredictivoBase):
    pass

class ModeloPredictivo(ModeloPredictivoBase):
    id_modelo: uuid.UUID
    fecha_entrenamiento: datetime
    model_config = ConfigDict(from_attributes=True)

class AlertaPredictivaBase(BaseModel):
    codigo_alerta: str
    placa: str
    subsistema: Optional[str] = "Rodamientos de alternador"
    severidad: Optional[str] = "CRITICA"
    probabilidad_falla: Optional[float] = 0.88
    rul_horas: Optional[float] = 6.2
    descripcion: Optional[str] = ""
    diagnostico_explicativo: Optional[str] = ""
    top_variables_shap: Optional[Any] = ""
    lat: Optional[float] = -11.85
    lng: Optional[float] = -76.45
    ubicacion_texto: Optional[str] = "km 132, San Mateo — Ticlio"
    estado: Optional[str] = "ACTIVA"

class AlertaPredictivaCreate(AlertaPredictivaBase):
    pass

class AlertaPredictiva(AlertaPredictivaBase):
    id_alerta: uuid.UUID
    fecha_deteccion: datetime
    model_config = ConfigDict(from_attributes=True)

class TallerMecanico(BaseModel):
    id_taller: uuid.UUID
    nombre: str
    ubicacion_km: str
    especialidad: str
    capacidad_bahias: str
    distancia_km: float
    tiempo_llegada_min: int
    lat: float
    lng: float
    activo: bool
    model_config = ConfigDict(from_attributes=True)

class AuxilioMecanico(BaseModel):
    id_auxilio: uuid.UUID
    codigo_sax: str
    placa: str
    incidente: str
    ubicacion_texto: str
    probabilidad_falla: float
    rul_horas: float
    id_taller_asignado: Optional[uuid.UUID] = None
    nombre_taller_asignado: Optional[str] = ""
    estado: str
    fecha_solicitud: datetime
    model_config = ConfigDict(from_attributes=True)

class AuxilioAsignarRequest(BaseModel):
    id_taller: uuid.UUID
    nombre_taller: str

class LogAuditoria(BaseModel):
    id_log: uuid.UUID
    fecha: datetime
    usuario_nombre: str
    usuario_rol: str
    recurso: str
    accion: str
    modulo: str
    detalle: str
    model_config = ConfigDict(from_attributes=True)

class KpiResumen(BaseModel):
    mtbf_horas: float
    mttr_horas: float
    costo_km_pen: float
    disponibilidad_flota_pct: float
    ahorro_predictivo_pen: float
    consumo_especifico_gal_km: float
    reduccion_paradas_pct: float
