from fastapi import APIRouter
from app.api.endpoints import auth, flota, geo, telemetria, operaciones, analitica, usuarios

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["Autenticación"])
api_router.include_router(flota.router, prefix="/flota", tags=["Gestión de Flota"])
api_router.include_router(geo.router, prefix="/geo", tags=["Geoespacial y Rutas"])
api_router.include_router(telemetria.router, prefix="/telemetria", tags=["Telemetría en Tiempo Real"])
api_router.include_router(operaciones.router, prefix="/operaciones", tags=["Operaciones y Mantenimiento"])
api_router.include_router(analitica.router, prefix="/analitica", tags=["Analítica, Auditoría y Modelos"])
api_router.include_router(usuarios.router, prefix="/usuarios", tags=["Gestión de Usuarios y Roles"])
