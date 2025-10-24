from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import uuid

class QuestionRequest(BaseModel):
    session_id: Optional[str] = None
    question: str

class QuestionResponse(BaseModel):
    answer: str
    session_id: str
    status: str  # 'existing' o 'renewed'

class InteractionLog(BaseModel):
    id: Optional[int] = None
    session_id: str
    timestamp: datetime
    user_question: str
    assistant_answer: str
    ip_address: Optional[str] = None

    class Config:
        from_attributes = True
