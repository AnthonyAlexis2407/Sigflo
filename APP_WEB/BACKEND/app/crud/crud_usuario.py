from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional
from app.models.usuario import Usuario
from app.schemas.usuario import UsuarioCreate
from app.core.security import get_password_hash

class CRUDUsuario:
    async def get_by_email(self, db: AsyncSession, email: str) -> Optional[Usuario]:
        result = await db.execute(select(Usuario).filter(Usuario.email == email))
        return result.scalars().first()

    async def create(self, db: AsyncSession, obj_in: UsuarioCreate) -> Usuario:
        db_obj = Usuario(
            email=obj_in.email,
            password_hash=get_password_hash(obj_in.password),
            rol=obj_in.rol,
            activo=obj_in.activo
        )
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj

crud_usuario = CRUDUsuario()
