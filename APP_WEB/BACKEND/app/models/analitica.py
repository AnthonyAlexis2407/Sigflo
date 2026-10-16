import uuid
from datetime import datetime, timezone
from sqlalchemy.orm import Mapped, mapped_column
from typing import Any
from sqlalchemy import String, Float, Integer, ForeignKey, DateTime, Text, Boolean, JSON
from app.db.base_class import Base
from app.models.types import GUID

class ModeloPredictivo(Base):
    __tablename__ = "modelos_predictivos"

    id_modelo: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    version: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    algoritmo: Mapped[str] = mapped_column(String(100), default="LightGBM + Random Survival Forests")
    recall: Mapped[float] = mapped_column(Float, default=0.91)
    precision_score: Mapped[float] = mapped_column(Float, default=0.78)
    f1_score: Mapped[float] = mapped_column(Float, default=0.84)
    auc_roc: Mapped[float] = mapped_column(Float, default=0.93)
    estado: Mapped[str] = mapped_column(String(50), default="Producción") # Producción, Candidata, Archivado, Entrenando
    fecha_entrenamiento: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    hiperparametros: Mapped[str] = mapped_column(Text, default="{}")
    matriz_confusion: Mapped[str] = mapped_column(Text, default='{"vp": 42, "fp": 12, "fn": 4, "vn": 182}')

class AlertaPredictiva(Base):
    __tablename__ = "alertas_predictivas"

    id_alerta: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    codigo_alerta: Mapped[str] = mapped_column(String(50), default="")
    placa: Mapped[str] = mapped_column(String(20), nullable=False)
    subsistema: Mapped[str] = mapped_column(String(100), default="Rodamientos de alternador")
    severidad: Mapped[str] = mapped_column(String(20), default="CRITICA") # CRITICA, ALTA, MEDIA
    probabilidad_falla: Mapped[float] = mapped_column(Float, default=0.88)
    rul_horas: Mapped[float] = mapped_column(Float, default=6.2)
    descripcion: Mapped[str] = mapped_column(Text, default="")
    diagnostico_explicativo: Mapped[str] = mapped_column(Text, default="")
    top_variables_shap: Mapped[Any] = mapped_column(JSON, default=list)  # jsonb en PostgreSQL
    lat: Mapped[float] = mapped_column(Float, default=-11.85)
    lng: Mapped[float] = mapped_column(Float, default=-76.45)
    ubicacion_texto: Mapped[str] = mapped_column(String(200), default="km 132, San Mateo — Ticlio")
    fecha_deteccion: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    estado: Mapped[str] = mapped_column(String(50), default="ACTIVA") # ACTIVA, DESCARTADA, EN_ATENCION

class TallerMecanico(Base):
    __tablename__ = "talleres_mecanicos"

    id_taller: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    nombre: Mapped[str] = mapped_column(String(150), nullable=False)
    ubicacion_km: Mapped[str] = mapped_column(String(100), default="")
    especialidad: Mapped[str] = mapped_column(String(200), default="Motor · Suspensión · Frenos")
    capacidad_bahias: Mapped[str] = mapped_column(String(50), default="2 de 3 bahías")
    distancia_km: Mapped[float] = mapped_column(Float, default=28.4)
    tiempo_llegada_min: Mapped[int] = mapped_column(Integer, default=34)
    lat: Mapped[float] = mapped_column(Float, default=-11.75)
    lng: Mapped[float] = mapped_column(Float, default=-76.30)
    activo: Mapped[bool] = mapped_column(Boolean, default=True)

class AuxilioMecanicoRuta(Base):
    __tablename__ = "auxilios_mecanicos"

    id_auxilio: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    codigo_sax: Mapped[str] = mapped_column(String(50), default="")
    placa: Mapped[str] = mapped_column(String(20), nullable=False)
    incidente: Mapped[str] = mapped_column(String(200), default="Degradación dinámica / rodamientos")
    ubicacion_texto: Mapped[str] = mapped_column(String(200), default="km 132, San Mateo — Ticlio")
    probabilidad_falla: Mapped[float] = mapped_column(Float, default=0.88)
    rul_horas: Mapped[float] = mapped_column(Float, default=6.2)
    id_taller_asignado: Mapped[uuid.UUID] = mapped_column(GUID, nullable=True)
    nombre_taller_asignado: Mapped[str] = mapped_column(String(150), default="")
    estado: Mapped[str] = mapped_column(String(50), default="Pendiente") # Pendiente, Asignado, En ruta, Concluido
    fecha_solicitud: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

class LogAuditoria(Base):
    __tablename__ = "logs_auditoria"

    id_log: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    fecha: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    usuario_nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    usuario_rol: Mapped[str] = mapped_column(String(100), default="Supervisor")
    recurso: Mapped[str] = mapped_column(String(100), default="")
    accion: Mapped[str] = mapped_column(String(100), nullable=False)
    modulo: Mapped[str] = mapped_column(String(50), nullable=False)
    detalle: Mapped[str] = mapped_column(Text, nullable=False)
