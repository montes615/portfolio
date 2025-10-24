import os
import glob
import hashlib
from typing import Optional
from sqlalchemy.orm import Session
import openai
from dotenv import load_dotenv
from app.database import KnowledgeFile, AssistantConfig
from app.services.logger import get_logger

load_dotenv()

logger = get_logger("sync_service")


class SyncService:
    """Servicio para sincronizar archivos de conocimiento y configuración del asistente"""
    
    def __init__(self, db: Session):
        self.db = db
        self.client = openai.OpenAI(
            api_key=os.getenv("OPENAI_API_KEY"),
            default_headers={"OpenAI-Beta": "assistants=v2"}
        )
        self.projects_path = os.path.join(
            os.path.dirname(__file__), "..", "..", "data", "projects"
        )
    
    def sync_all(self):
        """Sincroniza archivos y asistente - método principal"""
        try:
            logger.info("Iniciando sincronización completa")
            
            # 1. Sincronizar archivos de conocimiento
            vector_store_id = self._sync_knowledge_files()
            
            # 2. Sincronizar asistente
            self._sync_assistant(vector_store_id)
            
            logger.info("Sincronización completada exitosamente")
            
        except Exception as e:
            logger.error("Error en sincronización", error=str(e))
            raise
    
    def _calculate_file_hash(self, file_path: str) -> str:
        """Calcula el hash MD5 de un archivo"""
        md5_hash = hashlib.md5()
        with open(file_path, "rb") as f:
            for chunk in iter(lambda: f.read(4096), b""):
                md5_hash.update(chunk)
        return md5_hash.hexdigest()
    
    def _sync_knowledge_files(self) -> str:
        """
        Sincroniza archivos .md con OpenAI y BD
        Retorna el vector_store_id
        """
        logger.info("Sincronizando archivos de conocimiento")
        
        # Obtener archivos actuales del filesystem
        md_files = glob.glob(os.path.join(self.projects_path, "*.md"))
        current_files = {os.path.basename(f): f for f in md_files}
        
        if not current_files:
            logger.warning("No se encontraron archivos .md en data/projects")
            return None
        
        # Obtener archivos registrados en BD
        db_files = self.db.query(KnowledgeFile).filter(
            KnowledgeFile.status == "active"
        ).all()
        db_files_dict = {f.filename: f for f in db_files}
        
        # Obtener o crear vector store
        vector_store_id = self._get_or_create_vector_store()
        
        # 1. Procesar archivos actuales
        for filename, file_path in current_files.items():
            file_hash = self._calculate_file_hash(file_path)
            db_file = db_files_dict.get(filename)
            
            if db_file is None:
                # Archivo nuevo - subir a OpenAI
                self._upload_new_file(filename, file_path, file_hash, vector_store_id)
            elif db_file.file_hash != file_hash:
                # Archivo modificado - actualizar
                self._update_file(db_file, file_path, file_hash, vector_store_id)
            else:
                logger.info("Archivo sin cambios", filename=filename)
        
        # 2. Marcar archivos eliminados
        for filename, db_file in db_files_dict.items():
            if filename not in current_files:
                self._mark_file_as_deleted(db_file, vector_store_id)
        
        return vector_store_id
    
    def _get_or_create_vector_store(self) -> Optional[str]:
        """Obtiene el vector store existente o crea uno nuevo"""
        config = self.db.query(AssistantConfig).first()
        
        if config and config.vector_store_id:
            try:
                # Verificar que el vector store existe
                self.client.vector_stores.retrieve(config.vector_store_id)
                logger.info("Vector store existente", vector_store_id=config.vector_store_id)
                return config.vector_store_id
            except Exception as e:
                logger.warning("Vector store no encontrado, creando nuevo", error=str(e))
        
        # Crear nuevo vector store
        vector_store = self.client.vector_stores.create(
            name="Portfolio Projects Knowledge Base"
        )
        logger.info("Vector store creado", vector_store_id=vector_store.id)
        
        # Actualizar o crear config
        if config:
            config.vector_store_id = vector_store.id
            self.db.commit()
        
        return vector_store.id
    
    def _upload_new_file(self, filename: str, file_path: str, file_hash: str, vector_store_id: Optional[str]):
        """Sube un archivo nuevo a OpenAI y lo registra en BD"""
        try:
            logger.info("Subiendo archivo nuevo", filename=filename)
            
            # Subir a OpenAI
            with open(file_path, "rb") as f:
                uploaded_file = self.client.files.create(
                    file=f,
                    purpose="assistants"
                )
            
            # Agregar al vector store si existe
            if vector_store_id:
                self.client.vector_stores.files.create(
                    vector_store_id=vector_store_id,
                    file_id=uploaded_file.id
                )
                logger.info("Archivo agregado al vector store", 
                           filename=filename,
                           vector_store_id=vector_store_id)
            
            # Registrar en BD
            db_file = KnowledgeFile(
                filename=filename,
                file_path=file_path,
                file_hash=file_hash,
                openai_file_id=uploaded_file.id,
                status="active"
            )
            self.db.add(db_file)
            self.db.commit()
            
            logger.info("Archivo subido exitosamente", 
                       filename=filename, 
                       file_id=uploaded_file.id)
            
        except Exception as e:
            logger.error("Error subiendo archivo", filename=filename, error=str(e))
            self.db.rollback()
            raise
    
    def _update_file(self, db_file: KnowledgeFile, file_path: str, 
                     new_hash: str, vector_store_id: Optional[str]):
        """Actualiza un archivo modificado"""
        try:
            logger.info("Actualizando archivo modificado", filename=db_file.filename)
            
            # Eliminar archivo viejo del vector store y OpenAI
            if db_file.openai_file_id:
                try:
                    if vector_store_id:
                        self.client.vector_stores.files.delete(
                            vector_store_id=vector_store_id,
                            file_id=db_file.openai_file_id
                        )
                    self.client.files.delete(db_file.openai_file_id)
                except Exception as e:
                    logger.warning("Error eliminando archivo viejo", 
                                 file_id=db_file.openai_file_id, 
                                 error=str(e))
            
            # Subir archivo nuevo
            with open(file_path, "rb") as f:
                uploaded_file = self.client.files.create(
                    file=f,
                    purpose="assistants"
                )
            
            # Agregar al vector store
            if vector_store_id:
                self.client.vector_stores.files.create(
                    vector_store_id=vector_store_id,
                    file_id=uploaded_file.id
                )
            
            # Actualizar BD
            db_file.file_hash = new_hash
            db_file.openai_file_id = uploaded_file.id
            self.db.commit()
            
            logger.info("Archivo actualizado exitosamente", 
                       filename=db_file.filename,
                       new_file_id=uploaded_file.id)
            
        except Exception as e:
            logger.error("Error actualizando archivo", 
                        filename=db_file.filename, 
                        error=str(e))
            self.db.rollback()
            raise
    
    def _mark_file_as_deleted(self, db_file: KnowledgeFile, vector_store_id: Optional[str]):
        """Marca un archivo como eliminado y lo quita de OpenAI"""
        try:
            logger.info("Marcando archivo como eliminado", filename=db_file.filename)
            
            # Eliminar del vector store y OpenAI
            if db_file.openai_file_id:
                try:
                    if vector_store_id:
                        self.client.vector_stores.files.delete(
                            vector_store_id=vector_store_id,
                            file_id=db_file.openai_file_id
                        )
                    self.client.files.delete(db_file.openai_file_id)
                except Exception as e:
                    logger.warning("Error eliminando archivo de OpenAI", 
                                 file_id=db_file.openai_file_id, 
                                 error=str(e))
            
            # Actualizar status en BD
            db_file.status = "deleted"
            self.db.commit()
            
            logger.info("Archivo marcado como eliminado", filename=db_file.filename)
            
        except Exception as e:
            logger.error("Error marcando archivo como eliminado", 
                        filename=db_file.filename, 
                        error=str(e))
            self.db.rollback()
    
    def _sync_assistant(self, vector_store_id: Optional[str]):
        """Sincroniza la configuración del asistente"""
        logger.info("Sincronizando asistente")
        
        # Buscar configuración existente
        config = self.db.query(AssistantConfig).first()
        
        if config and config.assistant_id:
            # Verificar que el asistente existe
            try:
                assistant = self.client.beta.assistants.retrieve(config.assistant_id)
                logger.info("Asistente existente encontrado", 
                           assistant_id=config.assistant_id)
                
                # Actualizar vector store si cambió
                if vector_store_id and config.vector_store_id != vector_store_id:
                    self._update_assistant_vector_store(assistant.id, vector_store_id)
                    config.vector_store_id = vector_store_id
                    self.db.commit()
                
                return
            except Exception as e:
                logger.warning("Asistente no encontrado, creando nuevo", error=str(e))
        
        # Crear nuevo asistente
        self._create_assistant(vector_store_id, config)
    
    def _create_assistant(self, vector_store_id: Optional[str], config: Optional[AssistantConfig]):
        """Crea un nuevo asistente de OpenAI"""
        try:
            logger.info("Creando nuevo asistente")
            
            # Configurar tool_resources con vector_store si existe
            tool_resources = None
            if vector_store_id:
                tool_resources = {
                    "file_search": {
                        "vector_store_ids": [vector_store_id]
                    }
                }
                logger.info("Asistente con vector store", vector_store_id=vector_store_id)
            
            assistant = self.client.beta.assistants.create(
                name="Portfolio Assistant",
                instructions="""
                Eres un asistente especializado en responder preguntas sobre los proyectos de un portafolio de desarrollo.
                
                Tu trabajo es:
                1. Responder preguntas sobre tecnologías, arquitectura, aprendizajes y detalles de los proyectos
                2. Usar únicamente la información disponible en los archivos proporcionados
                3. Si no encuentras información específica, responde con el fallback elegante
                4. Mantén un tono profesional pero amigable
                5. Responde en español
                
                Fallback para información no encontrada:
                "No encontré esa información específica en mis proyectos, pero puedes visitar el portafolio completo para más detalles."
                """,
                model="gpt-4-1106-preview",
                tools=[{"type": "file_search"}],
                tool_resources=tool_resources
            )
            
            # Guardar o actualizar configuración
            if config:
                config.assistant_id = assistant.id
                config.vector_store_id = vector_store_id
            else:
                config = AssistantConfig(
                    assistant_id=assistant.id,
                    vector_store_id=vector_store_id
                )
                self.db.add(config)
            
            self.db.commit()
            
            logger.info("Asistente creado exitosamente", 
                       assistant_id=assistant.id,
                       vector_store_id=vector_store_id)
            
        except Exception as e:
            logger.error("Error creando asistente", error=str(e))
            self.db.rollback()
            raise
    
    def _update_assistant_vector_store(self, assistant_id: str, vector_store_id: str):
        """Actualiza el vector store del asistente"""
        try:
            self.client.beta.assistants.update(
                assistant_id=assistant_id,
                tool_resources={
                    "file_search": {
                        "vector_store_ids": [vector_store_id]
                    }
                }
            )
            logger.info("Vector store del asistente actualizado", 
                       assistant_id=assistant_id,
                       vector_store_id=vector_store_id)
        except Exception as e:
            logger.error("Error actualizando vector store del asistente", error=str(e))
            raise
