from sqlalchemy.orm import Session
from app.database import Interaction
from app.models import InteractionLog
from datetime import datetime

class StorageService:
    def __init__(self, db: Session):
        self.db = db
    
    def save_interaction(self, session_id: str, question: str, answer: str, ip_address: str = None) -> InteractionLog:
        """Guarda una interacción en la base de datos"""
        db_interaction = Interaction(
            session_id=session_id,
            user_question=question,
            assistant_answer=answer,
            ip_address=ip_address,
            timestamp=datetime.utcnow()
        )
        
        self.db.add(db_interaction)
        self.db.commit()
        self.db.refresh(db_interaction)
        
        return InteractionLog(
            id=db_interaction.id,
            session_id=db_interaction.session_id,
            timestamp=db_interaction.timestamp,
            user_question=db_interaction.user_question,
            assistant_answer=db_interaction.assistant_answer,
            ip_address=db_interaction.ip_address
        )
    
    def get_session_history(self, session_id: str, limit: int = 10) -> list[InteractionLog]:
        """Obtiene el historial de una sesión"""
        interactions = self.db.query(Interaction).filter(
            Interaction.session_id == session_id
        ).order_by(Interaction.timestamp.desc()).limit(limit).all()
        
        return [
            InteractionLog(
                id=interaction.id,
                session_id=interaction.session_id,
                timestamp=interaction.timestamp,
                user_question=interaction.user_question,
                assistant_answer=interaction.assistant_answer,
                ip_address=interaction.ip_address
            ) for interaction in interactions
        ]
