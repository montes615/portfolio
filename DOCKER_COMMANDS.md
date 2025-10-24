# 🚀 Comandos Rápidos - Portfolio Docker

## Desarrollo (Debug Mode)

### API + Database + Redis + pgAdmin
```bash
cd portfolio-api
docker compose up --build        # Iniciar servicios
docker compose up -d             # Iniciar en background
docker compose down              # Detener servicios
docker compose logs -f api       # Ver logs del API
docker compose exec api bash     # Acceder al contenedor
```

### Web (React + Vite)
```bash
cd portfolio-web
docker compose up --build        # Iniciar servicio
docker compose up -d             # Iniciar en background
docker compose down              # Detener servicio
docker compose logs -f web       # Ver logs
docker compose exec web sh       # Acceder al contenedor
```

## Producción (Production Mode)

```bash
# Desde la raíz del proyecto (/workspace/portfolio)
docker compose up --build        # Iniciar todos los servicios
docker compose up -d             # Iniciar en background
docker compose down              # Detener todos los servicios
docker compose ps                # Ver estado de servicios
docker compose logs -f           # Ver logs de todos
docker compose logs -f api       # Ver logs del API
docker compose logs -f web       # Ver logs del web
```

## Base de Datos

### Migraciones Alembic (Desarrollo)
```bash
cd portfolio-api
docker compose exec api alembic revision --autogenerate -m "descripción del cambio"
docker compose exec api alembic upgrade head
docker compose exec api alembic downgrade -1
docker compose exec api alembic history
```

### Migraciones Alembic (Producción)
```bash
# Desde la raíz
docker compose exec api alembic upgrade head
docker compose exec api alembic history
```

### Acceso Directo a PostgreSQL
```bash
# Desarrollo
cd portfolio-api
docker compose exec db psql -U portfolio_user -d portfolio_db

# Producción
docker compose exec db psql -U portfolio_user -d portfolio_db
```

### Backup y Restore
```bash
# Backup (Desarrollo)
cd portfolio-api
docker compose exec db pg_dump -U portfolio_user portfolio_db > backup.sql

# Restore (Desarrollo)
docker compose exec -T db psql -U portfolio_user -d portfolio_db < backup.sql

# Backup (Producción)
docker compose exec db pg_dump -U portfolio_user portfolio_db > backup_prod.sql

# Restore (Producción)
docker compose exec -T db psql -U portfolio_user -d portfolio_db < backup_prod.sql
```

## Limpieza y Mantenimiento

### Reconstruir desde cero
```bash
# Desarrollo API
cd portfolio-api
docker compose down -v
docker compose build --no-cache
docker compose up

# Desarrollo Web
cd portfolio-web
docker compose down -v
docker compose build --no-cache
docker compose up

# Producción
docker compose down -v
docker compose build --no-cache
docker compose up
```

### Limpiar volúmenes
```bash
# Desarrollo
docker compose down -v

# Producción
docker compose down -v
```

### Limpiar imágenes Docker
```bash
# Eliminar imágenes no usadas
docker image prune -a

# Eliminar todo (contenedores, imágenes, volúmenes, redes)
docker system prune -a --volumes
```

### Limpiar carpetas de datos
```bash
# ⚠️ CUIDADO: Esto eliminará todos los datos

# Desarrollo
rm -rf portfolio-api/test_db_data

# Producción
rm -rf db_data
```

## Debugging

### Ver logs en tiempo real
```bash
# Desarrollo API
cd portfolio-api
docker compose logs -f api
docker compose logs -f db
docker compose logs -f redis

# Desarrollo Web
cd portfolio-web
docker compose logs -f web

# Producción (todos)
docker compose logs -f

# Producción (servicio específico)
docker compose logs -f api
docker compose logs -f web
docker compose logs -f db
```

### Inspeccionar contenedor
```bash
# Desarrollo API
cd portfolio-api
docker compose exec api bash
docker compose exec db bash

# Desarrollo Web
cd portfolio-web
docker compose exec web sh

# Producción
docker compose exec api bash
docker compose exec web sh
docker compose exec db bash
```

### Ver procesos en ejecución
```bash
# Desarrollo
cd portfolio-api  # o portfolio-web
docker compose ps
docker compose top

# Producción
docker compose ps
docker compose top
```

### Reiniciar un servicio específico
```bash
# Desarrollo
cd portfolio-api
docker compose restart api
docker compose restart db

# Producción
docker compose restart api
docker compose restart web
docker compose restart db
```

## Testing

### Ejecutar tests en el API
```bash
# Desarrollo
cd portfolio-api
docker compose exec api pytest

# Con cobertura
docker compose exec api pytest --cov=app --cov-report=html

# Producción
docker compose exec api pytest
```

### Ejecutar linters
```bash
# API (Desarrollo)
cd portfolio-api
docker compose exec api flake8 app/
docker compose exec api black app/ --check

# Web (Desarrollo)
cd portfolio-web
docker compose exec web npm run lint
```

## Variables de Entorno

### Ver variables cargadas
```bash
# Desarrollo API
cd portfolio-api
docker compose exec api env | grep -E "DATABASE|REDIS|OPENAI"

# Desarrollo Web
cd portfolio-web
docker compose exec web env | grep VITE

# Producción
docker compose exec api env | grep -E "DATABASE|REDIS|OPENAI"
docker compose exec web env
```

## Recursos

### Ver uso de recursos
```bash
docker stats

# Solo servicios del proyecto
docker stats $(docker compose ps -q)
```

### Ver espacio usado por Docker
```bash
docker system df
docker system df -v
```

## URLs Útiles

### Desarrollo
- API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Web: http://localhost:5173
- pgAdmin: http://localhost:5050

### Producción
- Web: http://localhost:3000
- API: http://localhost:8001
- API Docs: http://localhost:8001/docs
- pgAdmin: http://localhost:5051

## Solución de Problemas

### Puerto en uso
```bash
# Ver qué proceso usa el puerto
sudo lsof -i :8000
sudo lsof -i :5173
sudo lsof -i :3000

# Matar proceso
sudo kill -9 <PID>
```

### Permisos en carpetas de datos
```bash
# Desarrollo
sudo chown -R $USER:$USER portfolio-api/test_db_data

# Producción
sudo chown -R $USER:$USER db_data
```

### Contenedor no arranca
```bash
# Ver logs completos
docker compose logs api

# Verificar configuración
docker compose config

# Verificar salud de contenedores
docker compose ps
```
