from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List

from app.models.analitica import ModeloPredictivo, AlertaPredictiva, LogAuditoria, AuxilioMecanicoRuta
from app.schemas.analitica import ModeloPredictivoCreate, AlertaPredictivaCreate, LogAuditoriaCreate, AuxilioMecanicoCreate

class CRUDModeloPredictivo:
    async def get_all(self, db: AsyncSession) -> List[ModeloPredictivo]:
        result = await db.execute(select(ModeloPredictivo))
        return result.scalars().all()

class CRUDAlertaPredictiva:
    async def get_all(self, db: AsyncSession) -> List[AlertaPredictiva]:
        result = await db.execute(select(AlertaPredictiva))
        return result.scalars().all()

class CRUDAuxilioMecanico:
    async def get_all(self, db: AsyncSession) -> List[AuxilioMecanicoRuta]:
        result = await db.execute(select(AuxilioMecanicoRuta))
        return result.scalars().all()

class CRUDLogAuditoria:
    async def get_all(self, db: AsyncSession) -> List[LogAuditoria]:
        result = await db.execute(select(LogAuditoria).order_by(LogAuditoria.fecha.desc()))
        return result.scalars().all()

crud_modelo = CRUDModeloPredictivo()
crud_alerta = CRUDAlertaPredictiva()
crud_auxilio = CRUDAuxilioMecanico()
crud_log = CRUDLogAuditoria()
