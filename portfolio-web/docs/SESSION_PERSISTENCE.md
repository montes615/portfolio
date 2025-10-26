# Sistema de Persistencia de Sesión del Chatbot

## 📋 Descripción

El chatbot implementa un sistema de persistencia de sesión usando `localStorage` del navegador. Esto permite mantener el contexto de la conversación incluso si:
- El usuario recarga la página
- El usuario cierra y vuelve a abrir el navegador
- El usuario navega a otra página y regresa

## 🔑 Características

### 1. **Persistencia Automática**
- El `session_id` se guarda automáticamente en `localStorage` después de cada interacción
- Se recupera automáticamente al cargar el componente
- No requiere ninguna acción del usuario

### 2. **Expiración de Sesión**
- **Tiempo de vida**: 7 días desde la última actualización
- Las sesiones expiradas se limpian automáticamente
- Se crea una nueva sesión después de la expiración

### 3. **Indicador Visual**
```
● Sesión activa (contexto guardado)  [🔄 Reiniciar conversación]
● Nueva sesión
```

### 4. **Reinicio Manual**
- Botón para reiniciar la conversación manualmente
- Limpia el `session_id` del localStorage
- Reinicia los mensajes al estado inicial
- Requiere confirmación del usuario

## 🗂️ Estructura de Archivos

```
src/
├── components/
│   └── ProjectChatbot.jsx       # Componente principal del chatbot
├── config/
│   └── api.js                   # Configuración de endpoints
└── utils/
    └── sessionStorage.js        # Utilidades para manejar localStorage
```

## 💾 Datos Almacenados en localStorage

| Key | Descripción | Ejemplo |
|-----|-------------|---------|
| `portfolio_chatbot_session_id` | UUID de la sesión | `"a8e87ca0-0f27-4f27-abb1-f963d58b35fc"` |
| `portfolio_chatbot_session_timestamp` | Timestamp de creación/actualización | `"1729987234567"` |

## 🔄 Flujo de Sesión

### Primera Visita
```
1. Usuario abre el chatbot
2. No hay session_id en localStorage
3. Usuario hace una pregunta
4. API retorna nuevo session_id
5. session_id se guarda en localStorage
   Status: "renewed"
```

### Visitas Subsecuentes (< 7 días)
```
1. Usuario abre el chatbot
2. session_id se recupera de localStorage
3. Usuario hace una pregunta
4. API mantiene el contexto usando session_id
5. session_id se actualiza en localStorage
   Status: "existing"
```

### Después de 7 días
```
1. Usuario abre el chatbot
2. session_id expirado se detecta
3. localStorage se limpia automáticamente
4. Usuario hace una pregunta
5. API crea nuevo session_id
6. Nuevo session_id se guarda
   Status: "renewed"
```

## 🛠️ API de Utilidades

### `loadSessionId()`
Recupera el session_id desde localStorage, verificando que no haya expirado.

```javascript
const sessionId = loadSessionId();
// Returns: string | null
```

### `saveSessionId(sessionId)`
Guarda el session_id en localStorage con timestamp actual.

```javascript
const saved = saveSessionId('uuid-here');
// Returns: boolean
```

### `clearSession()`
Limpia toda la información de sesión del localStorage.

```javascript
const cleared = clearSession();
// Returns: boolean
```

### `hasActiveSession()`
Verifica si hay una sesión activa válida.

```javascript
const hasSession = hasActiveSession();
// Returns: boolean
```

### `getSessionTimeRemainingFormatted()`
Retorna el tiempo restante de la sesión en formato legible.

```javascript
const timeLeft = getSessionTimeRemainingFormatted();
// Returns: "23h 45m restantes" | "Sin sesión activa"
```

## 🔍 Logs de Consola

El sistema genera logs informativos en la consola del navegador:

```
✅ Sesión recuperada desde localStorage: a8e87ca0-0f27-4f27-abb1-f963d58b35fc
⏱️ Tiempo restante: 23h 45m restantes
💾 Sesión guardada en localStorage: a8e87ca0-0f27-4f27-abb1-f963d58b35fc
🆕 Nueva sesión creada: b9f98db1-1g38-5g38-bcc2-g074e69c46gd
♻️ Sesión existente mantenida: a8e87ca0-0f27-4f27-abb1-f963d58b35fc
🗑️ Sesión limpiada
🔄 Conversación reiniciada
```

## 🧪 Testing Manual

### Probar Persistencia
1. Hacer una pregunta en el chatbot
2. Verificar en DevTools > Application > Local Storage
3. Recargar la página (F5)
4. Verificar que el indicador muestra "Sesión activa"
5. Hacer otra pregunta (debe mantener contexto)

### Probar Expiración
```javascript
// En la consola del navegador:
localStorage.setItem('portfolio_chatbot_session_timestamp', 
  Date.now() - (25 * 60 * 60 * 1000) // 25 horas atrás
);
// Recargar la página
```

### Probar Reinicio
1. Tener una sesión activa
2. Click en "🔄 Reiniciar conversación"
3. Confirmar el diálogo
4. Verificar que localStorage se limpió
5. Verificar que mensajes volvieron al estado inicial

## 🚨 Manejo de Errores

El sistema maneja errores de `localStorage` gracefully:
- Si `localStorage` no está disponible (modo incógnito en algunos navegadores)
- Si hay problemas de cuota excedida
- Si los datos están corruptos

En estos casos, el chatbot funciona normalmente pero sin persistencia.

## 🔐 Seguridad y Privacidad

- Solo se almacena el `session_id` (UUID anónimo)
- No se guardan mensajes en localStorage por defecto
- Los datos se limpian automáticamente después de 7 días
- El usuario puede limpiar manualmente con el botón de reiniciar

## 📱 Compatibilidad

Compatible con todos los navegadores modernos que soportan:
- `localStorage` API
- ES6+
- React Hooks

## 🎯 Próximas Mejoras (Opcional)

- [ ] Cachear mensajes en localStorage para recuperar conversaciones
- [ ] Sincronización con backend para sesiones multi-dispositivo
- [ ] Configuración de tiempo de expiración por usuario
- [ ] Exportar conversación completa
