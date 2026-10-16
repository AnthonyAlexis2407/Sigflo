from pydantic import BaseModel, EmailStr, Field, ConfigDict
import uuid
from typing import Optional
from datetime import datetime

class UsuarioBase(BaseModel):
    email: EmailStr
    nombre: Optional[str] = ""
    apellido: Optional[str] = ""
    rol: Optional[str] = "Administrador"
    activo: Optional[bool] = True
    bloqueado: Optional[bool] = False

class UsuarioCreate(UsuarioBase):
    password: str = Field(..., min_length=3, description="Contraseña de usuario")

class UsuarioUpdate(BaseModel):
    nombre: Optional[str] = None
    apellido: Optional[str] = None
    rol: Optional[str] = None
    activo: Optional[bool] = None
    bloqueado: Optional[bool] = None

class Usuario(UsuarioBase):
    id_usuario: uuid.UUID
    ultimo_acceso: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    access_token: str
    token_type: str
    user: Optional[Usuario] = None

class TokenPayload(BaseModel):
    sub: Optional[str] = None
