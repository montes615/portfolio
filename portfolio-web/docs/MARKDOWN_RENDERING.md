# Renderizado de Markdown en el Chatbot

## 📚 Librería Utilizada

**React Markdown** con **remark-gfm** (GitHub Flavored Markdown)

```javascript
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
```

## 🎨 Elementos Soportados

### ✅ Texto Básico
```markdown
**Texto en negrita** → Texto en negrita (dorado en bot)
*Texto en cursiva* → Texto en cursiva
~~Texto tachado~~ → Texto tachado
```

### ✅ Títulos
```markdown
# Título 1
## Título 2
### Título 3
```
- Color dorado (#fbbf24) para mensajes del bot
- Color negro para mensajes del usuario

### ✅ Listas No Ordenadas
```markdown
- Item 1
- Item 2
  - Sub-item 2.1
  - Sub-item 2.2
```
- Bullets dorados (●) para el bot
- Indentación automática

### ✅ Listas Ordenadas
```markdown
1. Primer item
2. Segundo item
3. Tercer item
```

### ✅ Código Inline
```markdown
Usar `código` inline
```
- Fondo semi-transparente
- Color dorado para el bot
- Fuente monoespaciada

### ✅ Bloques de Código
````markdown
```javascript
const ejemplo = "código";
console.log(ejemplo);
```
````
- Fondo oscuro
- Scroll horizontal si es necesario
- Syntax highlighting básico

### ✅ Enlaces
```markdown
[Texto del enlace](https://ejemplo.com)
```
- Color dorado con underline
- Hover effect (opacity)

### ✅ Citas (Blockquotes)
```markdown
> Esta es una cita importante
```
- Borde izquierdo dorado
- Texto en cursiva

### ✅ Tablas (GFM)
```markdown
| Columna 1 | Columna 2 |
|-----------|-----------|
| Dato 1    | Dato 2    |
```
- Headers con fondo dorado semi-transparente
- Bordes dorados

### ✅ Líneas Horizontales
```markdown
---
```

## 🎨 Personalización de Estilos

### Colores del Bot
- **Texto principal**: `#ffffff` (blanco)
- **Negritas/Títulos**: `#fbbf24` (dorado)
- **Código**: `#fbbf24` (dorado)
- **Enlaces**: `#fbbf24` (dorado)
- **Bullets**: `#fbbf24` (dorado)

### Colores del Usuario
- **Texto principal**: `#1a202c` (negro oscuro)
- **Negritas**: `#1a202c` (negro oscuro)
- **Fondo**: Gradiente dorado

## 📝 Ejemplo de Respuesta del API

**Input (Markdown crudo del API):**
```markdown
**Para la Plataforma de Aprendizaje Online:**

- **Frontend**: Next.js 13, TypeScript, Chakra UI
- **Backend**: Node.js, GraphQL, Apollo Server
- **Base de datos**: PostgreSQL, Redis

### Características principales

1. Sistema de autenticación OAuth 2.0
2. Streaming de video con AWS S3
3. Sistema de pagos con PayPal

Visita [la documentación](https://docs.ejemplo.com) para más detalles.
```

**Output (Renderizado visual):**

**Para la Plataforma de Aprendizaje Online:**

• **Frontend**: Next.js 13, TypeScript, Chakra UI
• **Backend**: Node.js, GraphQL, Apollo Server
• **Base de datos**: PostgreSQL, Redis

### Características principales

1. Sistema de autenticación OAuth 2.0
2. Streaming de video con AWS S3
3. Sistema de pagos con PayPal

Visita [la documentación](https://docs.ejemplo.com) para más detalles.

## 🔧 Implementación

### Componente Principal
```jsx
<MessageBubble isUser={message.isUser}>
  {message.isUser ? (
    // Usuario: texto plano
    message.text
  ) : (
    // Bot: Markdown renderizado
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {message.text}
    </ReactMarkdown>
  )}
</MessageBubble>
```

### Plugins Activos
- **remarkGfm**: GitHub Flavored Markdown
  - Tablas
  - Checkboxes
  - Strikethrough
  - Autolinks
  - Task lists

## 🎯 Mejores Prácticas

### Para el API
1. Usar Markdown limpio y bien formateado
2. Separar secciones con líneas en blanco
3. Usar negritas para destacar información importante
4. Estructurar respuestas largas con títulos
5. Usar listas para información enumerada

### Ejemplo Bien Formateado
```markdown
Los proyectos disponibles son:

**1. Plataforma de Aprendizaje Online**
- Frontend: Next.js, TypeScript
- Backend: Node.js, GraphQL

**2. E-commerce Full Stack**
- Frontend: React, Redux
- Backend: Node.js, Express
```

### ❌ Evitar
```markdown
Los proyectos disponibles son: **1. Plataforma de Aprendizaje Online** - Frontend: Next.js, TypeScript - Backend: Node.js, GraphQL **2. E-commerce Full Stack** - Frontend: React, Redux - Backend: Node.js, Express
```

## 🐛 Debugging

### Ver el Markdown Crudo
```javascript
console.log('Markdown recibido:', data.answer);
```

### Verificar Renderizado
1. Inspeccionar elemento en DevTools
2. Buscar componentes `<p>`, `<strong>`, `<ul>`, etc.
3. Verificar estilos aplicados

## 📦 Dependencias

```json
{
  "react-markdown": "^9.x.x",
  "remark-gfm": "^4.x.x"
}
```

## 🔄 Alternativas Futuras

Si necesitas más características:
- **rehype-highlight**: Syntax highlighting avanzado
- **rehype-katex**: Fórmulas matemáticas
- **remark-emoji**: Soporte mejorado de emojis
- **remark-breaks**: Saltos de línea automáticos

## 🎨 Temas Personalizados

Para cambiar el esquema de colores, edita las propiedades en `MessageBubble`:

```javascript
// Cambiar color de negritas
strong {
  color: ${props => props.isUser ? '#1a202c' : '#10b981'}; // Verde
}

// Cambiar bullets
ul li::marker {
  color: #ef4444; // Rojo
}
```
