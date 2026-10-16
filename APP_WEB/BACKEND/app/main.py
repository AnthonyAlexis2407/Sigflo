from contextlib import asynccontextmanager
from fastapi import FastAPI, WebSocket
from app.api.endpoints.telemetria import websocket_endpoint
from fastapi.middleware.cors import CORSMiddleware
from app.db.init_db import init_db
from app.api.api import api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Inicialización de la base de datos y carga de datos semilla
    await init_db()
    yield

app = FastAPI(
    title="SIGFLO API",
    description="Backend API para el Sistema Inteligente de Gestión de Flotas (SIGFLO)",
    version="1.0.0",
    lifespan=lifespan
)

# Configuración CORS completa para el Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "sistema": "SIGFLO - Sistema Inteligente de Gestión de Flotas",
        "estado": "Operativo",
        "documentacion": "/docs",
        "api_v1": "/api/v1"
    }

app.include_router(api_router, prefix="/api/v1")

# WebSocket en la raíz para compatibilidad con el proxy del frontend Vite y clientes directos
@app.websocket("/ws")
async def websocket_root_endpoint(websocket: WebSocket):
    await websocket_endpoint(websocket)

