import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Boolean, Float, Integer, ForeignKey, Date
from datetime import date
from app.db.base_class import Base
from app.models.types import GUID

class Conductor(Base):
    __tablename__ = "conductores"

    id_conductor: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    id_usuario: Mapped[uuid.UUID] = mapped_column(ForeignKey("usuarios.id_usuario"), nullable=True, unique=True)
    nombre_completo: Mapped[str] = mapped_column(String(100), default="")
    numero_licencia: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    categoria_licencia: Mapped[str] = mapped_column(String(20), default="A-IIIC")
    fecha_vencimiento_licencia: Mapped[date] = mapped_column(Date, nullable=True)

class UnidadVehicular(Base):
    __tablename__ = "unidades_vehiculares"

    id_unidad: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    placa: Mapped[str] = mapped_column(String(20), unique=True, index=True, nullable=False)
    vin: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    marca: Mapped[str] = mapped_column(String(50), default="Volvo")
    modelo: Mapped[str] = mapped_column(String(50), default="B420R")
    anio_fabricacion: Mapped[int] = mapped_column(Integer, default=2023)
    numero_motor: Mapped[str] = mapped_column(String(50), default="")
    tipo_combustible: Mapped[str] = mapped_column(String(50), default="Diésel B5")
    capacidad_asientos: Mapped[int] = mapped_column(Integer, default=50)
    configuracion: Mapped[str] = mapped_column(String(50), default="Bus dos pisos")
    capacidad_tanque_gal: Mapped[float] = mapped_column(Float, default=130.0)
    kilometraje_actual: Mapped[float] = mapped_column(Float, default=0.0)
    estado_operativo: Mapped[str] = mapped_column(String(50), default="OPERATIVO") # OPERATIVO, EN_RUTA, MANTENIMIENTO, INACTIVO
    
    conductor_titular: Mapped[str] = mapped_column(String(100), default="")
    conductor_relevo: Mapped[str] = mapped_column(String(100), default="")

    # Posición y telemetría en tiempo real más reciente
    lat: Mapped[float] = mapped_column(Float, default=-11.85)
    lng: Mapped[float] = mapped_column(Float, default=-76.45)
    velocidad_kmh: Mapped[float] = mapped_column(Float, default=0.0)
    rpm: Mapped[int] = mapped_column(Integer, default=0)
    temperatura_c: Mapped[float] = mapped_column(Float, default=85.0)
    vibracion_rms: Mapped[float] = mapped_column(Float, default=1.8)
    nivel_severidad: Mapped[str] = mapped_column(String(20), default="NORMAL") # NORMAL, ADVERTENCIA, CRITICO
    activo: Mapped[bool] = mapped_column(Boolean, default=True)

    dispositivo_iot = relationship("DispositivoIoT", back_populates="unidad", uselist=False, lazy="selectin")

class DispositivoIoT(Base):
    __tablename__ = "dispositivos_iot"

    id_dispositivo: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    codigo: Mapped[str] = mapped_column(String(50), default="")
    mac_address: Mapped[str] = mapped_column(String(17), unique=True, index=True, nullable=False)
    id_unidad: Mapped[uuid.UUID] = mapped_column(ForeignKey("unidades_vehiculares.id_unidad"), nullable=True, unique=True)
    topic_mqtt: Mapped[str] = mapped_column(String(255), nullable=False)
    frecuencia_muestreo_hz: Mapped[int] = mapped_column(Integer, default=10)
    firmware_version: Mapped[str] = mapped_column(String(50), default="v1.2.4")
    estado_conexion: Mapped[bool] = mapped_column(Boolean, default=True)

    unidad = relationship("UnidadVehicular", back_populates="dispositivo_iot", lazy="selectin")
