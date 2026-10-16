import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, text
from typing import List

from app.db.session import get_db
from app.models.usuario import Usuario
from app.models.analitica import LogAuditoria
from app.schemas.usuario import Usuario as UsuarioSchema, UsuarioCreate, UsuarioUpdate
from app.core.security import get_password_hash

router = APIRouter()

@router.get("", response_model=List[UsuarioSchema])
async def read_usuarios(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Usuario))
    return result.scalars().all()

@router.post("", response_model=UsuarioSchema)
async def create_usuario(user_in: UsuarioCreate, db: AsyncSession = Depends(get_db)):
    """RF-004 & RF-011: Registrar nuevo usuario con validación de unicidad de correo"""
    res = await db.execute(select(Usuario).where(Usuario.email == user_in.email))
    if res.scalars().first():
        raise HTTPException(status_code=400, detail="El correo electrónico ya se encuentra registrado.")
    
    db_obj = Usuario(
        email=user_in.email,
        password_hash=get_password_hash(user_in.password),
        nombre=user_in.nombre,
        apellido=user_in.apellido,
        rol=user_in.rol,
        activo=user_in.activo,
        bloqueado=user_in.bloqueado
    )
    db.add(db_obj)
    
    log = LogAuditoria(
        usuario_nombre="Administrador",
        usuario_rol="Administrador",
        recurso=user_in.email,
        accion="Creación de nuevo usuario",
        modulo="Usuarios y Roles",
        detalle=f"Usuario {user_in.email} creado con rol {user_in.rol}."
    )
    db.add(log)
    await db.commit()
    await db.refresh(db_obj)
    return db_obj

@router.post("/{id_usuario}/activar", response_model=UsuarioSchema)
async def activar_usuario(id_usuario: uuid.UUID, db: AsyncSession = Depends(get_db)):
    """RF-007: Reactivación de cuenta de usuario"""
    result = await db.execute(select(Usuario).where(Usuario.id_usuario == id_usuario))
    user = result.scalars().first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    user.activo = True
    
    log = LogAuditoria(
        usuario_nombre="Administrador",
        usuario_rol="Administrador",
        recurso=user.email,
        accion="Activación de cuenta de usuario",
        modulo="Usuarios y Roles",
        detalle=f"Cuenta {user.email} reactivada administrativamente."
    )
    db.add(log)
    await db.commit()
    await db.refresh(user)
    return user

@router.post("/{id_usuario}/desbloquear", response_model=UsuarioSchema)
async def desbloquear_usuario(id_usuario: uuid.UUID, db: AsyncSession = Depends(get_db)):
    """
    Desbloqueo de usuario mediante sp_desbloquear_reactivar_usuario
    """
    try:
        res = await db.execute(
            text("SELECT exito, mensaje FROM fn_desbloquear_reactivar_usuario(:id_usuario, :admin_nombre, :motivo)"),
            {
                "id_usuario": id_usuario,
                "admin_nombre": "Administrador",
                "motivo": "Desbloqueo administrativo tras verificación de identidad"
            }
        )
        row = res.mappings().first()
        await db.commit()
        if not row or not row["exito"]:
            raise HTTPException(status_code=400, detail=row["mensaje"] if row else "Error al desbloquear usuario")
    except HTTPException:
        raise
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Error en stored procedure: {str(e)}")

    result = await db.execute(select(Usuario).where(Usuario.id_usuario == id_usuario))
    user = result.scalars().first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado tras desbloqueo")
    return user

@router.post("/{id_usuario}/inactivar", response_model=UsuarioSchema)
async def inactivar_usuario(id_usuario: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Usuario).where(Usuario.id_usuario == id_usuario))
    user = result.scalars().first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    user.activo = False
    
    log = LogAuditoria(
        usuario_nombre="Administrador",
        usuario_rol="Administrador",
        recurso=user.email,
        accion="Inactivación de cuenta de usuario",
        modulo="Usuarios y Roles",
        detalle=f"Cuenta {user.email} dada de baja administrativamente."
    )
    db.add(log)
    await db.commit()
    await db.refresh(user)
    return user

@router.put("/{id_usuario}", response_model=UsuarioSchema)
async def update_usuario(id_usuario: uuid.UUID, user_in: dict, db: AsyncSession = Depends(get_db)):
    """Actualiza los datos de un usuario (ej: el rol)."""
    result = await db.execute(select(Usuario).where(Usuario.id_usuario == id_usuario))
    user = result.scalars().first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    old_role = user.rol
    if 'rol' in user_in:
        user.rol = user_in['rol']
        
        log = LogAuditoria(
            usuario_nombre="Administrador",
            usuario_rol="Administrador",
            recurso=user.email,
            accion="Actualización de rol",
            modulo="Usuarios y Roles",
            detalle=f"Rol de {user.email} cambiado de {old_role} a {user.rol}."
        )
        db.add(log)
        
    await db.commit()
    await db.refresh(user)
    return user

