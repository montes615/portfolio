FROM python:3.11-slim

# Establecer directorio de trabajo
WORKDIR /app

# Instalar dependencias del sistema
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# Copiar requirements y instalar dependencias Python
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip
RUN pip install --no-cache-dir -r requirements.txt

# Copiar código de la aplicación
COPY . .

# Hacer el script ejecutable
RUN chmod +x entrypoint.sh

# Crear directorio para migraciones si no existe
RUN mkdir -p app/migrations/versions

# Exponer puerto
EXPOSE 8000

# Usar el script de entrada
ENTRYPOINT ["./entrypoint.sh"]
