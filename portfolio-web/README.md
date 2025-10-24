# Portfolio Joseph Alberto Juárez Silva

[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF.svg)](https://vitejs.dev/)
[![Styled Components](https://img.shields.io/badge/styled--components-6.0-DB7093.svg)](https://styled-components.com/)

## 🐍 Acerca del Proyecto

Portfolio personal desarrollado en React con temática Python, diseñado para mostrar mi experiencia como desarrollador especializado en automatización de procesos y análisis de datos.

### 🌟 Características

- **Diseño Responsive**: Totalmente adaptable a todos los dispositivos
- **Temática Python**: Paleta de colores inspirada en el logo de Python (azules y amarillos)
- **Animaciones Fluidas**: Transiciones suaves y efectos visuales atractivos
- **Navegación Intuitiva**: Scroll suave entre secciones
- **Formulario de Contacto**: Sistema de contacto integrado

## 🚀 Tecnologías Utilizadas

- **React 18.2** - Biblioteca de JavaScript para la interfaz
- **Vite 5.0** - Build tool rápido y moderno
- **Styled Components** - CSS-in-JS para estilos dinámicos
- **JavaScript ES6+** - Características modernas del lenguaje

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx      # Navegación principal
│   ├── Hero.jsx        # Sección de presentación
│   ├── About.jsx       # Información personal y habilidades
│   ├── Projects.jsx    # Portafolio de proyectos
│   └── Contact.jsx     # Formulario de contacto
├── App.jsx             # Componente principal
└── main.jsx           # Punto de entrada
```

## 🔧 Instalación y Desarrollo

### Prerrequisitos

**Opción 1: Sin Docker**
- Node.js 18 o superior
- npm o yarn

**Opción 2: Con Docker** (Recomendado)
- Docker
- Docker Compose

### Instalación Local (Sin Docker)

1. Clona el repositorio:
```bash
git clone <repository-url>
cd portfolio-web
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env
# Edita .env y configura la URL del API si es necesario
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:5173](http://localhost:5173) en tu navegador

### 🐳 Instalación con Docker

#### Modo Desarrollo (Debug)

Para levantar solo el servicio web con hot reload:

```bash
# Configurar variables de entorno
cp .env.example .env

# Levantar el servicio
docker compose up --build
```

El servicio estará disponible en [http://localhost:5173](http://localhost:5173)

**Características del modo desarrollo:**
- Hot reload activado (cambios en el código se reflejan automáticamente)
- Puerto: 5173
- Código montado como volumen
- Servidor de desarrollo de Vite

#### Modo Producción

Para el modo producción, usa el `docker-compose.yml` principal en la raíz del proyecto:

```bash
# Desde la raíz del proyecto portfolio/
cd ..
docker compose up --build
```

El servicio estará disponible en [http://localhost:3000](http://localhost:3000)

**Características del modo producción:**
- Build optimizado de React
- Servido con Nginx
- Puerto: 3000
- Compresión gzip activada
- Cache optimizado para assets

#### Comandos Docker Útiles

```bash
# Iniciar en modo detached (background)
docker compose up -d

# Ver logs
docker compose logs -f web

# Detener servicios
docker compose down

# Reconstruir desde cero
docker compose down -v
docker compose build --no-cache
docker compose up

# Acceder al contenedor
docker compose exec web sh
```

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter de código

## 👨‍💻 Sobre el Desarrollador

**Joseph Alberto Juárez Silva**

- 📧 **Email**: josephsilvagg@gmail.com
- 📱 **Teléfono**: 5612999781
- 💼 **Especialidad**: Automatización de Procesos y Desarrollo Python
- 🎯 **Experiencia**: 4+ años en desarrollo de software

### Tecnologías Principales

- **Backend**: Python (FastAPI, Flask, Pandas, Pydantic, SQLModel)
- **Frontend**: JavaScript, React, React Native
- **Bases de Datos**: PostgreSQL, MySQL, SQL Server, Oracle
- **Otros**: PHP, Linux Server Configuration

## 🌟 Proyectos Destacados

1. **Algoritmo 3D Bin Packing** - Optimización de empaquetado tridimensional
2. **Sistema de Procesos Encolados** - Prevención de saturación en BD
3. **Automatización Masiva** - Activación de teléfonos Oracle-SQL Server
4. **App Móvil B2C** - E-commerce completo con React Native

## � Configuración del API

Este proyecto se conecta al API del portfolio para el chatbot de proyectos. Configura la URL del API en el archivo `.env`:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

**Desarrollo:**
- Si levantas el API localmente: `http://localhost:8000/api/v1`
- Si usas Docker en modo producción: `http://localhost:8001/api/v1`

**Producción:**
- Actualiza con la URL de tu API en producción

## �🚀 Despliegue

### Despliegue con Docker (Recomendado)

El proyecto incluye una configuración completa de Docker:

1. **Desarrollo**: Usa `docker compose up` en este directorio
2. **Producción**: Usa el `docker-compose.yml` de la raíz del proyecto

Ver documentación completa en el `README.md` principal del proyecto.

### Despliegue en Plataformas Cloud

El proyecto también está configurado para desplegarse en:

- **Vercel** (recomendado para React)
- **Netlify**
- **GitHub Pages**

Para desplegar en Vercel:

```bash
npm run build
# Sube la carpeta 'dist' a Vercel
```

**Variables de entorno necesarias en producción:**
- `VITE_API_URL`: URL del API en producción

## 📝 Licencia

Este proyecto es de uso personal y está disponible como referencia para otros desarrolladores.

---

⭐ **¿Te gusta el proyecto?** ¡No dudes en darle una estrella!

📬 **¿Tienes algún proyecto en mente?** ¡Contáctame y hablemos!
