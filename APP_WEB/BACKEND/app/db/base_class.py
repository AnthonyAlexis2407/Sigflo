import uuid
from typing import Any
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID

class Base(DeclarativeBase):
    id: Any
    __name__: str

    # Función utilitaria para generar nombres de tablas a partir de la clase
    @classmethod
    def get_table_name(cls):
        return cls.__name__.lower()
