import openai
import os
import glob
from typing import Optional
from dotenv import load_dotenv
from app.services.logger import get_logger

load_dotenv()

logger = get_logger("assistant")

class AssistantService:
    def __init__(self):
        self.client = openai.OpenAI(
            api_key=os.getenv("OPENAI_API_KEY"),
            default_headers={"OpenAI-Beta": "assistants=v2"}
        )
        self.assistant_id = None
        self.knowledge_base_files = []
        self._setup_assistant()
    
    def _setup_assistant(self):
        """Configura el assistant de OpenAI y carga los archivos .md"""
        try:
            # Cargar archivos de proyectos
            self._load_knowledge_base()
            
            # Crear o recuperar assistant
            self._create_assistant()
            
        except Exception as e:
            logger.error("Error setting up assistant", error=str(e))
            raise
    
    def _load_knowledge_base(self):
        """Carga todos los archivos .md de la carpeta data/projects"""
        projects_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "projects")
        md_files = glob.glob(os.path.join(projects_path, "*.md"))
        
        if not md_files:
            logger.warning("No se encontraron archivos .md en data/projects")
            return
        
        # Subir archivos a OpenAI
        for file_path in md_files:
            try:
                with open(file_path, "rb") as file:
                    uploaded_file = self.client.files.create(
                        file=file,
                        purpose="assistants"
                    )
                    self.knowledge_base_files.append(uploaded_file.id)
                    logger.info("Archivo cargado", file_path=file_path, file_id=uploaded_file.id)
            except Exception as e:
                logger.error("Error cargando archivo", file_path=file_path, error=str(e))
    
    def _create_assistant(self):
        """Crea el assistant de OpenAI con sintaxis compatible"""
        try:
            # Usar sintaxis más simple que funciona con la versión actual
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
                tools=[{"type": "file_search"}]
            )
            
            # Si tenemos archivos, intentamos asociarlos
            if self.knowledge_base_files:
                try:
                    # Intentar actualizar el assistant con archivos
                    self.client.beta.assistants.update(
                        assistant_id=assistant.id,
                        file_ids=self.knowledge_base_files
                    )
                    logger.info("Archivos asociados al assistant", count=len(self.knowledge_base_files))
                except Exception as e:
                    logger.warning("No se pudieron asociar archivos directamente", error=str(e))
            
            self.assistant_id = assistant.id
            logger.info("Assistant creado exitosamente", assistant_id=self.assistant_id)
            
        except Exception as e:
            logger.error("Error creando assistant", error=str(e))
            raise
    
    async def ask_question(self, question: str, session_id: str) -> str:
        """Procesa una pregunta y devuelve la respuesta del assistant"""
        try:
            # Crear thread para la conversación
            thread = self.client.beta.threads.create()
            
            # Agregar mensaje del usuario
            self.client.beta.threads.messages.create(
                thread_id=thread.id,
                role="user",
                content=question
            )
            
            # Ejecutar el assistant
            run = self.client.beta.threads.runs.create(
                thread_id=thread.id,
                assistant_id=self.assistant_id
            )
            
            # Esperar la respuesta
            while run.status in ["queued", "in_progress", "cancelling"]:
                run = self.client.beta.threads.runs.retrieve(
                    thread_id=thread.id,
                    run_id=run.id
                )
            
            if run.status == "completed":
                # Obtener mensajes
                messages = self.client.beta.threads.messages.list(
                    thread_id=thread.id
                )
                
                # Obtener la respuesta del assistant (último mensaje)
                assistant_message = messages.data[0]
                response = assistant_message.content[0].text.value
                
                logger.info("Pregunta procesada exitosamente", 
                           session_id=session_id, 
                           question=question[:100])
                
                return response
            else:
                logger.error("Error en la ejecución del assistant", 
                           run_status=run.status, 
                           session_id=session_id)
                return self._get_fallback_response()
                
        except Exception as e:
            logger.error("Error procesando pregunta", 
                        error=str(e), 
                        session_id=session_id)
            return self._get_fallback_response()
    
    def _get_fallback_response(self) -> str:
        """Respuesta de fallback cuando hay errores"""
        return "No encontré esa información en mis proyectos, pero puedes visitar el portafolio completo para más detalles."
