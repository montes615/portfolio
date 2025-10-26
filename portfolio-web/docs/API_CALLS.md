# Configuración de API

## Variables de Entorno en Vite

En proyectos Vite (React), las variables de entorno **DEBEN** tener el prefijo `VITE_` para estar disponibles en el código del cliente.

### Cómo funcionan:

1. **Archivo `.env`** (local):
   ```env
   VITE_API_URL=http://localhost:8000/api/v1
   ```

2. **Acceso en el código**:
   ```javascript
   import.meta.env.VITE_API_URL
   ```

3. **Docker**:
   - En desarrollo: El `.env` se monta y las variables se pasan al contenedor
   - En producción: Las variables se inyectan en tiempo de build mediante `ARG` en el Dockerfile

## Uso

```javascript
import { API_ENDPOINTS } from '../config/api';

// Hacer una petición
const response = await fetch(API_ENDPOINTS.ASK, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ question: 'Mi pregunta', session_id: null })
});

const data = await response.json();
// data = { answer: "...", session_id: "uuid", status: "renewed" }
```

## Endpoints Disponibles

- `API_ENDPOINTS.ASK` - POST - Enviar pregunta al chatbot

## Manejo de Sesión

El componente `ProjectChatbot` maneja automáticamente el `session_id`:

1. **Primera pregunta**: `session_id = null` → API retorna nuevo UUID
2. **Preguntas siguientes**: Usa el `session_id` recibido para mantener contexto
3. **Status**:
   - `"renewed"` - Nueva sesión creada
   - `"existing"` - Sesión existente, mantiene contexto
