# Portfolio API

API en Python con FastAPI que permite a los visitantes de un portafolio web realizar preguntas sobre proyectos usando OpenAI Assistants API.

## 🚀 Características

- **Consultas inteligentes**: Responde preguntas sobre proyectos usando OpenAI Assistants API
- **Base de conocimiento**: Archivos .md como fuente de información
- **Historial de conversaciones**: Almacenamiento en PostgreSQL
- **Rate limiting**: Protección contra abuso de la API
- **Logs estructurados**: Seguimiento detallado de interacciones
- **Usuarios anónimos**: No requiere registro
- **Deployment con Docker**: Fácil configuración y despliegue

## 🛠️ Tecnologías

- **Python 3.11+**
- **FastAPI** - Framework web moderno y rápido
- **OpenAI SDK** - Integración con OpenAI Assistants API
- **PostgreSQL** - Base de datos relacional
- **Redis** - Cache y rate limiting
- **SQLAlchemy** - ORM para Python
- **Alembic** - Migraciones de base de datos
- **Structlog** - Logging estructurado
- **Docker** - Containerización

## 📁 Estructura del proyecto

```
portfolio-api/
├── app/
│   ├── main.py              # Punto de entrada FastAPI
│   ├── routes.py            # Endpoints de la API
│   ├── models.py            # Esquemas Pydantic
│   ├── database.py          # Configuración de base de datos
│   ├── services/
│   │   ├── assistant.py     # Lógica OpenAI Assistant
│   │   ├── storage.py       # Manejo de historial
│   │   ├── limiter.py       # Rate limiting
│   │   └── logger.py        # Configuración de logs
│   └── migrations/          # Migraciones Alembic
├── data/
│   └── projects/            # Archivos .md de proyectos
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🚀 Instalación y configuración

### Prerrequisitos

**Opción 1: Sin Docker**
- Python 3.11 o superior
- PostgreSQL 15+
- Redis 7+

**Opción 2: Con Docker** (Recomendado)
- Docker
- Docker Compose

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd portfolio-api
```

### 2. Variables de entorno

Copia el archivo de ejemplo y configura las variables:

```bash
cp .env.example .env
```

Configura las siguientes variables en `.env`:

```env
# OpenAI API Key (REQUERIDO)
OPENAI_API_KEY=your_openai_api_key_here

# Database
DATABASE_URL=postgresql://portfolio_user:portfolio_pass@db:5432/portfolio_db
POSTGRES_DB=portfolio_db
POSTGRES_USER=portfolio_user
POSTGRES_PASSWORD=portfolio_pass

# Redis
REDIS_URL=redis://redis:6379

# pgAdmin
PGADMIN_DEFAULT_EMAIL=admin@example.com
PGADMIN_DEFAULT_PASSWORD=admin
```

### 3. 🐳 Deployment con Docker (Recomendado)

#### Modo Desarrollo (Debug)

Para levantar todos los servicios (API + PostgreSQL + Redis + pgAdmin) con hot reload:

```bash
# Construir y ejecutar todos los servicios
docker compose up --build

# O en modo detached (background)
docker compose up -d

# Ver logs
docker compose logs -f api

# Parar servicios
docker compose down
```

**Características del modo desarrollo:**
- Hot reload activado (cambios en el código se reflejan automáticamente)
- Puerto API: 8000
- Puerto PostgreSQL: 5432
- Puerto Redis: 6379
- Puerto pgAdmin: 5050
- Base de datos guardada en: `test_db_data/` (mounted volume)
- Código montado como volumen

**URLs disponibles:**
- API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- pgAdmin: http://localhost:5050

#### Modo Producción

Para el modo producción, usa el `docker-compose.yml` principal en la raíz del proyecto:

```bash
# Desde la raíz del proyecto portfolio/
cd ..
docker compose up --build
```

**Características del modo producción:**
- Optimizado para producción
- Puerto API: 8001
- Puerto PostgreSQL: 5433
- Puerto Redis: 6380
- Puerto pgAdmin: 5051
- Base de datos guardada en: `db_data/` (raíz del proyecto)
- Sin hot reload

**URLs disponibles:**
- API: http://localhost:8001
- API Docs: http://localhost:8001/docs
- pgAdmin: http://localhost:5051

#### Comandos Docker Útiles

```bash
# Reconstruir desde cero
docker compose down -v
docker compose build --no-cache
docker compose up

# Acceder al contenedor
docker compose exec api bash

# Ejecutar migraciones
docker compose exec api alembic upgrade head

# Ver logs de todos los servicios
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f api
docker compose logs -f db
docker compose logs -f redis
```

### 4. Instalación local (Sin Docker)

Si prefieres ejecutar sin Docker:

```bash
# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Asegúrate de tener PostgreSQL y Redis ejecutándose
# Actualiza DATABASE_URL y REDIS_URL en .env con localhost

# Configurar base de datos
alembic upgrade head

# Ejecutar aplicación
uvicorn app.main:app --reload --port 8000
```

## 📖 Uso de la API

### Endpoint principal: Hacer preguntas

```http
POST /api/v1/ask
Content-Type: application/json

{
    "session_id": "optional-session-id",
    "question": "¿Qué tecnologías usaste en el proyecto de e-commerce?"
}
```

**Respuesta:**

```json
{
    "answer": "En el proyecto de e-commerce utilicé React 18 con Redux Toolkit para el frontend, Node.js con Express.js para el backend, MongoDB como base de datos, y Stripe para el procesamiento de pagos.",
    "session_id": "abc123-def456-ghi789"
}
```

### Otros endpoints

```http
# Health check
GET /api/v1/health

# Obtener historial de sesión
GET /api/v1/history/{session_id}

# Documentación automática
GET /docs
```

## 📝 Agregar proyectos

1. Crea archivos `.md` en `data/projects/`
2. Incluye información sobre:
   - Descripción del proyecto
   - Tecnologías utilizadas
   - Arquitectura
   - Características principales
   - Aprendizajes

**Ejemplo:**

```markdown
# Mi Proyecto

## Descripción
Descripción detallada del proyecto...

## Tecnologías utilizadas
- Frontend: React, TypeScript
- Backend: Node.js, Express
- Base de datos: PostgreSQL

## Aprendizajes
Los principales aprendizajes fueron...
```

## 🔒 Rate Limiting

La API implementa rate limiting para prevenir abuso:

- **5 requests por minuto** por IP
- Respuesta HTTP 429 cuando se excede el límite
- Headers con información de rate limit

## 📊 Logs

Los logs se generan en formato JSON estructurado:

```json
{
    "timestamp": "2025-09-05T12:00:00Z",
    "session_id": "abc123",
    "ip": "192.168.0.10",
    "question": "¿Qué tecnologías usaste?",
    "answer": "Usé React, Node.js..."
}
```

## 🛠️ Desarrollo

### Ejecutar tests

```bash
# Tests unitarios
pytest

# Tests con coverage
pytest --cov=app
```

### Migraciones de base de datos

#### Con Docker (Desarrollo)

```bash
# Crear nueva migración
docker compose exec api alembic revision --autogenerate -m "Descripción del cambio"

# Aplicar migraciones
docker compose exec api alembic upgrade head

# Revertir migración
docker compose exec api alembic downgrade -1

# Ver historial
docker compose exec api alembic history
```

#### Con Docker (Producción)

```bash
# Desde la raíz del proyecto
docker compose exec api alembic upgrade head
docker compose exec api alembic history
```

#### Sin Docker

```bash
# Crear nueva migración
alembic revision --autogenerate -m "Descripción del cambio"

# Aplicar migraciones
alembic upgrade head

# Revertir migración
alembic downgrade -1
```

### Acceso a base de datos con pgAdmin

#### Modo Desarrollo
Con docker compose ejecutándose, puedes acceder a pgAdmin en:
- URL: http://localhost:5050
- Email: admin@example.com
- Password: admin

#### Modo Producción
- URL: http://localhost:5051
- Credenciales: Las configuradas en `.env` de la raíz

**Configurar conexión al servidor PostgreSQL:**
1. Click derecho en "Servers" → "Register" → "Server"
2. En "General": Nombre: Portfolio DB
3. En "Connection":
   - Host: `db`
   - Port: `5432`
   - Database: `portfolio_db`
   - Username: `portfolio_user`
   - Password: (la de tu .env)

## 🔧 Configuración avanzada

### Variables de entorno disponibles

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `OPENAI_API_KEY` | API key de OpenAI | (requerido) |
| `DATABASE_URL` | URL de conexión PostgreSQL | (ver .env.example) |
| `REDIS_URL` | URL de conexión Redis | redis://localhost:6379 |
| `LOG_LEVEL` | Nivel de logging | INFO |
| `RATE_LIMIT` | Límite de requests | 5/minute |

### Personalización del Assistant

El comportamiento del assistant se puede modificar en `app/services/assistant.py`:

- Instrucciones del sistema
- Modelo de OpenAI a usar
- Configuración de retrieval

## 🚀 Deployment en producción

1. Configura variables de entorno seguras
2. Usa HTTPS en producción
3. Configura CORS para dominios específicos
4. Implementa monitoring y alertas
5. Configura backup de base de datos

## 📄 Licencia

Este proyecto está bajo la licencia MIT.
