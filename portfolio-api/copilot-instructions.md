📄 Instrucciones para el agente de IA: Construcción de API de Portafolio con OpenAI
🎯 Objetivo

Construir una API en Python con FastAPI que permita a los visitantes de un portafolio web realizar preguntas sobre proyectos (tecnologías utilizadas, arquitectura, aprendizajes, etc.), usando la OpenAI Assistants API con archivos .md como knowledge base.

La API debe:

Recibir consultas de usuarios anónimos.

Responder con contexto basado en los archivos .md.

Guardar un historial básico de interacciones en PostgreSQL.

Aplicar rate limiting para evitar abusos.

Contar con fallback elegante en caso de que el modelo no encuentre información.

Generar logs estructurados para análisis.

Estar lista para despliegue en Docker.

🔧 Requisitos técnicos

Lenguaje: Python 3.11+

Framework: FastAPI

Cliente LLM: openai SDK

Base de datos: PostgreSQL (SQLAlchemy + Alembic para migraciones)

Rate limiting: slowapi o fastapi-limiter

Logging: structlog

Deploy: Docker + docker-compose

📂 Estructura del proyecto
/portfolio-api
  ├── app/
  │   ├── main.py          # FastAPI entrypoint
  │   ├── routes.py        # Endpoints
  │   ├── services/
  │   │   ├── assistant.py # Lógica de interacción con OpenAI
  │   │   ├── storage.py   # Manejo de historial en PostgreSQL
  │   │   ├── limiter.py   # Configuración de rate limiting
  │   │   └── logger.py    # Configuración de logs estructurados
  │   ├── models.py        # Esquemas Pydantic
  │   ├── database.py      # Conexión a PostgreSQL
  │   └── migrations/      # Archivos Alembic
  ├── data/
  │   └── projects/        # Archivos .md con los proyectos
  ├── requirements.txt
  ├── Dockerfile
  └── docker-compose.yml

📌 Funcionalidades principales
1. Endpoint para preguntas

POST /ask
Input:

{
  "session_id": "optional string",
  "question": "¿Qué tecnologías usaste en el proyecto X?"
}


Output:

{
  "answer": "Usé FastAPI, PostgreSQL y Docker...",
  "session_id": "abc123"
}


Si el cliente no manda session_id, el backend genera un identificador anónimo (UUID).

2. Manejo de usuarios anónimos

Identificación por session_id.

El session_id se devuelve en la primera respuesta.

3. Historial de interacciones en PostgreSQL

Tabla interactions con columnas:

id (PK)

session_id (UUID)

timestamp (TIMESTAMP)

user_question (TEXT)

assistant_answer (TEXT)

4. Rate Limiting

Configurar con fastapi-limiter o slowapi.

Ejemplo: máximo 5 requests por minuto por IP o session_id.

5. Fallback elegante

Si el modelo no encuentra respuesta relevante en los .md:

"No encontré esa información en mis proyectos, pero puedes visitar el portafolio completo en [URL]."

6. Logs estructurados

Uso de structlog.

Cada interacción debe generar un log en formato JSON con:

{
  "timestamp": "2025-09-05T12:00:00Z",
  "session_id": "abc123",
  "ip": "192.168.0.10",
  "question": "¿Qué tecnologías usaste en el proyecto X?",
  "answer": "FastAPI, PostgreSQL, Docker"
}


Logs deben imprimirse en stdout para ser capturados por Docker.

🚀 Configuración Docker
Dockerfile

Basado en python:3.11-slim.

Instala dependencias desde requirements.txt.

Expone el puerto 8000.

docker-compose.yml

Servicios:

api → corre la aplicación FastAPI.

db → PostgreSQL con persistencia en volumen.

(opcional) pgadmin para explorar la DB.