import openai
import os
from typing import Optional, Tuple
from datetime import datetime
from dotenv import load_dotenv
from sqlalchemy.orm import Session
from app.database import AssistantConfig, ConversationThread
from app.services.logger import get_logger

load_dotenv()

logger = get_logger("assistant")

class AssistantService:
    def __init__(self):
        self.client = openai.OpenAI(
            api_key=os.getenv("OPENAI_API_KEY"),
            default_headers={"OpenAI-Beta": "assistants=v2"}
        )
    
    def _get_assistant_id(self, db: Session) -> Optional[str]:
        """Obtiene el assistant_id desde la base de datos"""
        config = db.query(AssistantConfig).first()
        if config and config.assistant_id:
            return config.assistant_id
        
        logger.error("No se encontró configuración del asistente en BD")
        return None
    
    def _get_or_create_thread(self, session_id: str, db: Session) -> Tuple[str, bool]:
        """
        Obtiene o crea un thread para una sesión
        Retorna (thread_id, is_new)
        """
        # Buscar thread existente
        conversation = db.query(ConversationThread).filter(
            ConversationThread.session_id == session_id
        ).first()
        
        if conversation:
            # Verificar que el thread todavía existe en OpenAI
            try:
                self.client.beta.threads.retrieve(conversation.thread_id)
                logger.info("Thread existente encontrado", 
                           session_id=session_id, 
                           thread_id=conversation.thread_id)
                return conversation.thread_id, False
            except Exception as e:
                logger.warning("Thread no encontrado en OpenAI, creando nuevo", 
                             session_id=session_id,
                             old_thread_id=conversation.thread_id,
                             error=str(e))
                # Thread no existe en OpenAI, crear uno nuevo y actualizar BD
                thread = self.client.beta.threads.create()
                conversation.thread_id = thread.id
                db.commit()
                
                logger.info("Thread recreado", 
                           session_id=session_id, 
                           new_thread_id=thread.id)
                return thread.id, True
        
        # Crear nuevo thread
        try:
            thread = self.client.beta.threads.create()
            
            # Guardar en BD
            new_conversation = ConversationThread(
                session_id=session_id,
                thread_id=thread.id
            )
            db.add(new_conversation)
            db.commit()
            
            logger.info("Nuevo thread creado", 
                       session_id=session_id, 
                       thread_id=thread.id)
            
            return thread.id, True
            
        except Exception as e:
            logger.error("Error creando thread", error=str(e))
            db.rollback()
            raise
    
    async def ask_question(self, question: str, session_id: str, db: Session) -> Tuple[str, bool]:
        """
        Procesa una pregunta y devuelve la respuesta del assistant
        Retorna (respuesta, is_new_thread)
        """
        try:
            # Obtener assistant_id desde BD
            assistant_id = self._get_assistant_id(db)
            if not assistant_id:
                return self._get_fallback_response(), False
            
            # Obtener o crear thread
            thread_id, is_new = self._get_or_create_thread(session_id, db)
            
            # Agregar mensaje del usuario
            # El asistente ya tiene acceso al vector store, no necesitamos attachments
            self.client.beta.threads.messages.create(
                thread_id=thread_id,
                role="user",
                content=question
            )
            
            # Ejecutar el assistant
            run = self.client.beta.threads.runs.create(
                thread_id=thread_id,
                assistant_id=assistant_id
            )
            
            # Esperar la respuesta
            while run.status in ["queued", "in_progress", "cancelling"]:
                run = self.client.beta.threads.runs.retrieve(
                    thread_id=thread_id,
                    run_id=run.id
                )
            
            if run.status == "completed":
                # Obtener mensajes
                messages = self.client.beta.threads.messages.list(
                    thread_id=thread_id
                )
                
                # Obtener la respuesta del assistant (último mensaje)
                assistant_message = messages.data[0]
                response = assistant_message.content[0].text.value
                
                # Actualizar timestamp del último mensaje
                conversation = db.query(ConversationThread).filter(
                    ConversationThread.session_id == session_id
                ).first()
                if conversation:
                    conversation.last_message_at = datetime.utcnow()
                    db.commit()
                
                logger.info("Pregunta procesada exitosamente", 
                           session_id=session_id, 
                           question=question[:100])
                
                return response, is_new
            else:
                logger.error("Error en la ejecución del assistant", 
                           run_status=run.status, 
                           session_id=session_id)
                return self._get_fallback_response(), is_new
                
        except Exception as e:
            logger.error("Error procesando pregunta", 
                        error=str(e), 
                        session_id=session_id)
            return self._get_fallback_response(), False
    
    def _get_fallback_response(self) -> str:
        """Respuesta de fallback cuando hay errores"""
        return "No encontré esa información en mis proyectos, pero puedes visitar el portafolio completo para más detalles."
