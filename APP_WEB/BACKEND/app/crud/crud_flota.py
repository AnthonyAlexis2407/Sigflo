from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List, Optional
from app.models.flota import UnidadVehicular, DispositivoIoT
from app.schemas.flota import UnidadVehicularCreate, DispositivoIoTCreate

class CRUDUnidadVehicular:
    async def get_all(self, db: AsyncSession, skip: int = 0, limit: int = 100) -> List[UnidadVehicular]:
        result = await db.execute(select(UnidadVehicular).offset(skip).limit(limit))
        return result.scalars().all()

    async def create(self, db: AsyncSession, obj_in: UnidadVehicularCreate) -> UnidadVehicular:
        db_obj = UnidadVehicular(**obj_in.model_dump())
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj

class CRUDDispositivoIoT:
    async def get_all(self, db: AsyncSession, skip: int = 0, limit: int = 100) -> List[DispositivoIoT]:
        result = await db.execute(select(DispositivoIoT).offset(skip).limit(limit))
        return result.scalars().all()

    async def create(self, db: AsyncSession, obj_in: DispositivoIoTCreate) -> DispositivoIoT:
        db_obj = DispositivoIoT(**obj_in.model_dump())
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj

crud_unidad = CRUDUnidadVehicular()
crud_iot = CRUDDispositivoIoT()
