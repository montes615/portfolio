from fastapi import APIRouter, Depends, Request, HTTPException
from sqlalchemy.orm import Session
from app.models import QuestionRequest, QuestionResponse
from app.database import get_db
from app.services.assistant import AssistantService
from app.services.storage import StorageService
from app.services.logger import log_interaction
from app.services.limiter import limiter
import uuid

router = APIRouter()

# Instancia global del assistant
assistant_service = AssistantService()

@router.post("/ask", response_model=QuestionResponse)
@limiter.limit("5/minute")
async def ask_question(
    request: Request,
    question_data: QuestionRequest, 
    db: Session = Depends(get_db)
):
    """
    Endpoint principal para recibir preguntas sobre proyectos
    """
    # Generar session_id si no se proporciona
    session_id = question_data.session_id or str(uuid.uuid4())
    
    # Obtener IP del cliente
    client_ip = request.client.host
    
    try:
        # Procesar pregunta con el assistant
        answer = await assistant_service.ask_question(
            question=question_data.question,
            session_id=session_id
        )
        
        # Guardar interacción en la base de datos
        storage_service = StorageService(db)
        storage_service.save_interaction(
            session_id=session_id,
            question=question_data.question,
            answer=answer,
            ip_address=client_ip
        )
        
        # Log estructurado
        log_interaction(
            session_id=session_id,
            ip=client_ip,
            question=question_data.question,
            answer=answer
        )
        
        return QuestionResponse(
            answer=answer,
            session_id=session_id
        )
        
    except Exception as e:
        # Log del error
        log_interaction(
            session_id=session_id,
            ip=client_ip,
            question=question_data.question,
            answer=f"Error: {str(e)}"
        )
        
        raise HTTPException(
            status_code=500,
            detail="Error procesando la pregunta. Intenta nuevamente."
        )

@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "message": "Portfolio API is running"}

@router.get("/history/{session_id}")
async def get_session_history(session_id: str, db: Session = Depends(get_db)):
    """
    Obtiene el historial de una sesión específica
    """
    storage_service = StorageService(db)
    history = storage_service.get_session_history(session_id)
    
    return {
        "session_id": session_id,
        "history": history
    }
