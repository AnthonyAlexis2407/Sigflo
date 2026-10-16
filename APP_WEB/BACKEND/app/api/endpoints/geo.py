import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from typing import List

from app.db.session import get_db
from app.models.geo import RutaInterprovincial, ParadaAutorizada
from app.schemas.geo import (
    RutaInterprovincial as RutaSchema,
    RutaInterprovincialCreate,
    RutaInterprovincialUpdate,
    ParadaAutorizada as ParadaSchema,
    ParadaAutorizadaCreate
)

router = APIRouter()

@router.get("/rutas", response_model=List[RutaSchema])
async def read_rutas(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(RutaInterprovincial).options(selectinload(RutaInterprovincial.paradas)))
    return result.scalars().all()

@router.get("/rutas/{id_or_codigo}", response_model=RutaSchema)
async def read_ruta(id_or_codigo: str, db: AsyncSession = Depends(get_db)):
    try:
        val_uuid = uuid.UUID(id_or_codigo)
        query = select(RutaInterprovincial).where(RutaInterprovincial.id_ruta == val_uuid).options(selectinload(RutaInterprovincial.paradas))
    except ValueError:
        query = select(RutaInterprovincial).where(RutaInterprovincial.codigo_ruta == id_or_codigo).options(selectinload(RutaInterprovincial.paradas))
        
    result = await db.execute(query)
    ruta = result.scalars().first()
    if not ruta:
        raise HTTPException(status_code=404, detail="Ruta no encontrada")
    return ruta

@router.put("/rutas/{id_or_codigo}", response_model=RutaSchema)
async def update_ruta(id_or_codigo: str, ruta_in: RutaInterprovincialUpdate, db: AsyncSession = Depends(get_db)):
    """RF-038: Editar trazado y parámetros de ruta"""
    try:
        val_uuid = uuid.UUID(id_or_codigo)
        query = select(RutaInterprovincial).where(RutaInterprovincial.id_ruta == val_uuid).options(selectinload(RutaInterprovincial.paradas))
    except ValueError:
        query = select(RutaInterprovincial).where(RutaInterprovincial.codigo_ruta == id_or_codigo).options(selectinload(RutaInterprovincial.paradas))
        
    result = await db.execute(query)
    ruta = result.scalars().first()
    if not ruta:
        raise HTTPException(status_code=404, detail="Ruta no encontrada")
        
    update_data = ruta_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(ruta, field, value)
        
    await db.commit()
    await db.refresh(ruta)
    return ruta

@router.post("/rutas", response_model=RutaSchema)
async def create_ruta(ruta_in: RutaInterprovincialCreate, db: AsyncSession = Depends(get_db)):
    db_ruta = RutaInterprovincial(**ruta_in.model_dump())
    db.add(db_ruta)
    await db.commit()
    await db.refresh(db_ruta)
    return db_ruta

@router.delete("/rutas/{id_or_codigo}")
async def delete_ruta(id_or_codigo: str, db: AsyncSession = Depends(get_db)):
    try:
        val_uuid = uuid.UUID(id_or_codigo)
        query = select(RutaInterprovincial).where(RutaInterprovincial.id_ruta == val_uuid).options(selectinload(RutaInterprovincial.paradas))
    except ValueError:
        query = select(RutaInterprovincial).where(RutaInterprovincial.codigo_ruta == id_or_codigo).options(selectinload(RutaInterprovincial.paradas))
        
    result = await db.execute(query)
    ruta = result.scalars().first()
    if not ruta:
        raise HTTPException(status_code=404, detail="Ruta no encontrada")
    
    await db.delete(ruta)
    await db.commit()
    return {"status": "success", "mensaje": "Ruta eliminada exitosamente"}

@router.get("/paradas", response_model=List[ParadaSchema])
async def read_paradas(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ParadaAutorizada))
    return result.scalars().all()

@router.post("/paradas", response_model=ParadaSchema)
async def create_parada(parada_in: ParadaAutorizadaCreate, db: AsyncSession = Depends(get_db)):
    db_parada = ParadaAutorizada(**parada_in.model_dump())
    db.add(db_parada)
    await db.commit()
    await db.refresh(db_parada)
    return db_parada

@router.delete("/paradas/{id_parada}")
async def delete_parada(id_parada: uuid.UUID, db: AsyncSession = Depends(get_db)):
    """RF-046: Eliminar o inactivar una parada"""
    result = await db.execute(select(ParadaAutorizada).where(ParadaAutorizada.id_parada == id_parada))
    parada = result.scalars().first()
    if not parada:
        raise HTTPException(status_code=404, detail="Parada no encontrada")
    await db.delete(parada)
    await db.commit()
    return {"status": "success", "mensaje": "Parada eliminada exitosamente"}
