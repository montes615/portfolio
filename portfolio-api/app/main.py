from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from slowapi.errors import RateLimitExceeded
from app.routes import router
from app.database import create_tables, SessionLocal
from app.services.limiter import limiter, rate_limit_exceeded_handler
from app.services.logger import configure_logging, get_logger
from app.services.sync_service import SyncService
import os

# Configurar logging
configure_logging()
logger = get_logger("main")

# Crear aplicación FastAPI
app = FastAPI(
    title="Portfolio API",
    description="API para consultas sobre proyectos del portafolio usando OpenAI Assistants",
    version="1.0.0"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En producción, especificar dominios exactos
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Agregar rate limiter
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, rate_limit_exceeded_handler)

# Incluir rutas
app.include_router(router, prefix="/api/v1")

@app.on_event("startup")
async def startup_event():
    """Inicialización de la aplicación"""
    logger.info("Iniciando Portfolio API")
    
    # Las tablas se crean con Alembic migrations en entrypoint.sh
    # No se usa create_tables() aquí para evitar conflictos
    
    # Sincronizar base de conocimiento
    try:
        db = SessionLocal()
        sync_service = SyncService(db)
        sync_service.sync_all()
        db.close()
        logger.info("Sincronización inicial completada")
    except Exception as e:
        logger.error("Error en sincronización inicial", error=str(e))
        # No lanzar excepción para permitir que la API inicie

@app.get("/")
async def root():
    """Endpoint raíz"""
    return {
        "message": "Portfolio API",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
