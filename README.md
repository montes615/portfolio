# Portfolio - Docker Setup

Este proyecto contiene dos servicios principales:
- **portfolio-api**: API REST con FastAPI
- **portfolio-web**: Aplicación web con React + Vite

## 🚀 Inicio Rápido

### Requisitos Previos
- Docker
- Docker Compose

## 📦 Modos de Ejecución

### 1. Modo Desarrollo (Debug) - Servicios Individuales

#### Levantar solo el API (con base de datos, redis y pgAdmin)

```bash
cd portfolio-api
docker compose up --build
```

**Características:**
- Hot reload activado
- Puerto API: `8000`
- Puerto PostgreSQL: `5432`
- Puerto Redis: `6379`
- Puerto pgAdmin: `5050` (http://localhost:5050)
- Base de datos guardada en: `portfolio-api/test_db_data/`
- Código montado como volumen para desarrollo

**URLs:**
- API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- pgAdmin: http://localhost:5050

#### Levantar solo el Web

```bash
cd portfolio-web
docker compose up --build
```

**Características:**
- Hot reload activado
- Puerto Web: `5173`
- Código montado como volumen para desarrollo

**URLs:**
- Web: http://localhost:5173

### 2. Modo Producción - Todos los Servicios

```bash
# Desde la raíz del proyecto
docker compose up --build
```

**Características:**
- Optimizado para producción
- Puerto API: `8001`
- Puerto Web: `3000` (servido con Nginx)
- Puerto PostgreSQL: `5433`
- Puerto Redis: `6380`
- Puerto pgAdmin: `5051`
- Base de datos guardada en: `db_data/`
- Build estático de React servido por Nginx

**URLs:**
- Web: http://localhost:3000
- API: http://localhost:8001
- API Docs: http://localhost:8001/docs
- pgAdmin: http://localhost:5051

## ⚙️ Configuración

### Variables de Entorno

Cada servicio tiene su propio archivo `.env`:

1. **portfolio-api/.env** - Para desarrollo del API
2. **portfolio-web/.env** - Para desarrollo del web
3. **.env** (raíz) - Para producción

Los archivos `.env.example` contienen plantillas con las variables necesarias.

### Configurar las Variables de Entorno

1. **API (Desarrollo):**
```bash
cd portfolio-api
cp .env.example .env
# Editar .env y agregar tu OPENAI_API_KEY
```

2. **Web (Desarrollo):**
```bash
cd portfolio-web
cp .env.example .env
# La URL del API ya está configurada para desarrollo
```

3. **Producción:**
```bash
# En la raíz del proyecto
cp .env.example .env
# Editar .env y configurar:
# - OPENAI_API_KEY
# - Contraseñas de producción
# - VITE_API_URL (ya configurada para producción)
```

## 🗄️ Base de Datos

### Migraciones con Alembic

```bash
# Desarrollo (dentro del contenedor del API)
docker compose exec api alembic revision --autogenerate -m "descripcion"
docker compose exec api alembic upgrade head

# Producción
docker compose exec api alembic upgrade head
```

### Acceder a pgAdmin

1. Abrir http://localhost:5050 (desarrollo) o http://localhost:5051 (producción)
2. Login con credenciales del .env:
   - Email: `admin@example.com`
   - Password: `admin` (desarrollo) o tu contraseña de producción

3. Agregar servidor:
   - Host: `db`
   - Port: `5432`
   - Username: del `.env`
   - Password: del `.env`

## 🛑 Detener los Servicios

```bash
# Detener servicios
docker compose down

# Detener y eliminar volúmenes (¡CUIDADO! Elimina datos)
docker compose down -v
```

## 🧹 Limpiar Todo

```bash
# Eliminar contenedores, imágenes y volúmenes
docker compose down -v --rmi all

# Limpiar carpetas de datos (desarrollo)
rm -rf portfolio-api/test_db_data

# Limpiar carpetas de datos (producción)
rm -rf db_data
```

## 📝 Notas Importantes

1. **OPENAI_API_KEY**: Es necesaria para que funcione el chatbot del portfolio. Debes configurarla en los archivos `.env`.

2. **Datos de Desarrollo vs Producción**:
   - Desarrollo: datos en `portfolio-api/test_db_data/`
   - Producción: datos en `db_data/` (raíz)

3. **Hot Reload**:
   - En modo desarrollo, los cambios en el código se reflejan automáticamente
   - No es necesario reiniciar los contenedores

4. **Puertos**:
   - Los puertos son diferentes en desarrollo y producción para evitar conflictos
   - Puedes levantar ambos modos simultáneamente si es necesario

## 🔧 Troubleshooting

### El puerto está en uso
Si un puerto está ocupado, puedes cambiar el mapeo en el `docker-compose.yml` o detener el servicio que lo está usando.

### Permisos en carpetas de datos
```bash
sudo chown -R $USER:$USER portfolio-api/test_db_data
sudo chown -R $USER:$USER db_data
```

### Reconstruir desde cero
```bash
docker compose down -v
docker compose build --no-cache
docker compose up
```
