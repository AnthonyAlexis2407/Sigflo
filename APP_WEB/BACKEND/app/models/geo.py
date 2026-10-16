import uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Float, Integer, ForeignKey, Text
from app.db.base_class import Base
from app.models.types import GUID

class RutaInterprovincial(Base):
    __tablename__ = "rutas_interprovinciales"

    id_ruta: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    nombre_ruta: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    codigo_ruta: Mapped[str] = mapped_column(String(50), default="PE-22")
    origen: Mapped[str] = mapped_column(String(100), default="Lima (Terminal Plaza Norte)")
    destino: Mapped[str] = mapped_column(String(100), default="Huancayo (Terminal Terrestre)")
    distancia_km: Mapped[float] = mapped_column(Float, default=305.0)
    tiempo_estimado_horas: Mapped[float] = mapped_column(Float, default=6.5)
    ancho_corredor_metros: Mapped[float] = mapped_column(Float, default=500.0)
    geojson_trazado: Mapped[str] = mapped_column(Text, default="[]")
    estado: Mapped[str] = mapped_column(String(20), default="ACTIVA")

    paradas = relationship("ParadaAutorizada", back_populates="ruta", cascade="all, delete-orphan", lazy="selectin")

class ParadaAutorizada(Base):
    __tablename__ = "paradas_autorizadas"

    id_parada: Mapped[uuid.UUID] = mapped_column(GUID, primary_key=True, default=uuid.uuid4)
    id_ruta: Mapped[uuid.UUID] = mapped_column(ForeignKey("rutas_interprovinciales.id_ruta"), nullable=False)
    nombre_parada: Mapped[str] = mapped_column(String(100), nullable=False)
    lat: Mapped[float] = mapped_column(Float, nullable=False)
    lng: Mapped[float] = mapped_column(Float, nullable=False)
    radio_tolerancia_metros: Mapped[float] = mapped_column(Float, default=150.0)
    tiempo_maximo_minutos: Mapped[int] = mapped_column(Integer, default=15)
    tipo_parada: Mapped[str] = mapped_column(String(50), default="AUTORIZADA")

    ruta = relationship("RutaInterprovincial", back_populates="paradas", lazy="selectin")
