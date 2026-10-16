from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from app.models.operaciones import OrdenTrabajo, EventoParadaNoPlanificada
from app.schemas.operaciones import OrdenTrabajoCreate, EventoParadaCreate

class CRUDOrdenTrabajo:
    async def get_all(self, db: AsyncSession, skip: int = 0, limit: int = 100) -> List[OrdenTrabajo]:
        result = await db.execute(select(OrdenTrabajo).offset(skip).limit(limit))
        return result.scalars().all()

    async def create(self, db: AsyncSession, obj_in: OrdenTrabajoCreate) -> OrdenTrabajo:
        db_obj = OrdenTrabajo(**obj_in.model_dump())
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj

class CRUDEventoParada:
    async def get_all(self, db: AsyncSession, skip: int = 0, limit: int = 100) -> List[EventoParadaNoPlanificada]:
        result = await db.execute(select(EventoParadaNoPlanificada).offset(skip).limit(limit))
        return result.scalars().all()

    async def create(self, db: AsyncSession, obj_in: EventoParadaCreate) -> EventoParadaNoPlanificada:
        db_obj = EventoParadaNoPlanificada(**obj_in.model_dump())
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj

crud_orden = CRUDOrdenTrabajo()
crud_parada = CRUDEventoParada()
