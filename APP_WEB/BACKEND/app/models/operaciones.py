import uuid
from datetime import datetime, timezone
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Float, Integer, ForeignKey, DateTime, Text, Boolean
from app.db.base_class import Base
from app.models.types import GUID

class Viaje(Base):
    __tablename__ = "viajes"

    id_viaje: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    id_unidad: Mapped[uuid.UUID] = mapped_column(ForeignKey("unidades_vehiculares.id_unidad"), nullable=False)
    id_conductor: Mapped[uuid.UUID] = mapped_column(ForeignKey("conductores.id_conductor"), nullable=True)
    id_ruta: Mapped[uuid.UUID] = mapped_column(ForeignKey("rutas_interprovinciales.id_ruta"), nullable=True)
    fecha_inicio: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    fecha_fin: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    estado: Mapped[str] = mapped_column(String(50), default="EN_CURSO") # EN_CURSO, FINALIZADO, CANCELADO

class EventoParadaNoPlanificada(Base):
    __tablename__ = "eventos_paradas_no_planificadas"

    id_evento: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    codigo_evento: Mapped[str] = mapped_column(String(50), default="")
    placa: Mapped[str] = mapped_column(String(20), nullable=False)
    conductor_nombre: Mapped[str] = mapped_column(String(100), default="")
    fecha_hora: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    duracion_minutos: Mapped[int] = mapped_column(Integer, default=15)
    ubicacion: Mapped[str] = mapped_column(String(200), default="")
    lat: Mapped[float] = mapped_column(Float, default=-11.85)
    lng: Mapped[float] = mapped_column(Float, default=-76.45)
    motivo: Mapped[str] = mapped_column(String(100), default="Falla mecánica")
    justificacion_conductor: Mapped[str] = mapped_column(Text, nullable=True)
    estado_validacion: Mapped[str] = mapped_column(String(50), default="Pendiente") # Pendiente, Justificada, Injustificada
    audio_alerta_emitida: Mapped[bool] = mapped_column(Boolean, default=True)

class OrdenTrabajo(Base):
    __tablename__ = "ordenes_trabajo"

    id_orden: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    numero_ot: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    placa: Mapped[str] = mapped_column(String(20), nullable=False)
    fecha_creacion: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    fecha_cierre: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)
    tipo_mantenimiento: Mapped[str] = mapped_column(String(50), nullable=False) # Predictivo, Correctivo, Preventivo
    sistema_afectado: Mapped[str] = mapped_column(String(100), default="Transmisión")
    descripcion_falla: Mapped[str] = mapped_column(Text, nullable=False)
    prioridad: Mapped[str] = mapped_column(String(20), default="Alta") # Crítica, Alta, Media, Baja
    estado: Mapped[str] = mapped_column(String(20), default="En taller") # Abierta, En taller, Cerrada
    tecnico_asignado: Mapped[str] = mapped_column(String(100), default="")
    taller_asignado: Mapped[str] = mapped_column(String(150), default="")
    diagnostico_real: Mapped[str] = mapped_column(Text, default="")
    calificacion_predictiva: Mapped[str] = mapped_column(String(50), default="Verdadero positivo") # Verdadero positivo, Falso positivo
    costo_repuestos_pen: Mapped[float] = mapped_column(Float, default=0.0)
    costo_mano_obra_pen: Mapped[float] = mapped_column(Float, default=0.0)
    horas_inactividad: Mapped[float] = mapped_column(Float, default=0.0)
