from fastapi import APIRouter, Depends, Request, HTTPException
from sqlalchemy.orm import Session
from app.models import QuestionRequest, QuestionResponse
from app.database import get_db, ConversationThread
from app.services.assistant import AssistantService
from app.services.storage import StorageService
from app.services.sync_service import SyncService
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
    # Determinar session_id y estado
    session_id = question_data.session_id
    status = "existing"
    
    if not session_id:
        # No se proporcionó session_id - crear nuevo
        session_id = str(uuid.uuid4())
        status = "renewed"
    else:
        # Verificar si el session_id existe en BD
        conversation = db.query(ConversationThread).filter(
            ConversationThread.session_id == session_id
        ).first()
        
        if not conversation:
            # Session_id proporcionado pero no existe - crear nuevo
            session_id = str(uuid.uuid4())
            status = "renewed"
    
    # Obtener IP del cliente
    client_ip = request.client.host
    
    try:
        # Procesar pregunta con el assistant
        answer, is_new_thread = await assistant_service.ask_question(
            question=question_data.question,
            session_id=session_id,
            db=db
        )
        
        # Si se creó un thread nuevo (por cualquier razón), actualizar status
        if is_new_thread:
            status = "renewed"
        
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
            session_id=session_id,
            status=status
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
@limiter.limit("5/minute")
async def get_session_history(request: Request, session_id: str, db: Session = Depends(get_db)):
    """
    Obtiene el historial de una sesión específica
    """
    storage_service = StorageService(db)
    history = storage_service.get_session_history(session_id)

    # Log de acceso al historial
    log_interaction(
        session_id=session_id,
        ip=request.client.host,
        question="Historial de sesión solicitado",
        answer=f"Historial de {len(history)} interacciones"
    )

    return {
        "session_id": session_id,
        "history": history
    }

@router.post("/admin/sync")
async def sync_knowledge_base(db: Session = Depends(get_db)):
    """
    Endpoint administrativo para sincronizar manualmente la base de conocimiento
    """
    try:
        sync_service = SyncService(db)
        sync_service.sync_all()
        
        return {
            "status": "success",
            "message": "Base de conocimiento sincronizada exitosamente"
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error sincronizando base de conocimiento: {str(e)}"
        )
