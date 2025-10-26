/**
 * Utilidades para manejar la sesión del chatbot en localStorage
 */

export const STORAGE_KEYS = {
    SESSION_ID: 'portfolio_chatbot_session_id',
    SESSION_TIMESTAMP: 'portfolio_chatbot_session_timestamp',
    MESSAGES_CACHE: 'portfolio_chatbot_messages' // Opcional: para cachear mensajes
};

// Tiempo de expiración de la sesión (7 días)
export const SESSION_EXPIRY_TIME = 7 * 24 * 60 * 60 * 1000;

/**
 * Guarda el session_id en localStorage
 * @param {string} sessionId - El ID de la sesión
 * @returns {boolean} - true si se guardó correctamente
 */
export const saveSessionId = (sessionId) => {
    try {
        localStorage.setItem(STORAGE_KEYS.SESSION_ID, sessionId);
        localStorage.setItem(STORAGE_KEYS.SESSION_TIMESTAMP, Date.now().toString());
        return true;
    } catch (error) {
        console.error('Error al guardar sesión:', error);
        return false;
    }
};

/**
 * Recupera el session_id desde localStorage
 * @returns {string|null} - El session_id o null si no existe o expiró
 */
export const loadSessionId = () => {
    try {
        const storedSessionId = localStorage.getItem(STORAGE_KEYS.SESSION_ID);
        const storedTimestamp = localStorage.getItem(STORAGE_KEYS.SESSION_TIMESTAMP);

        if (!storedSessionId || !storedTimestamp) {
            return null;
        }

        const timestamp = parseInt(storedTimestamp, 10);
        const now = Date.now();

        // Verificar si la sesión no ha expirado
        if (now - timestamp < SESSION_EXPIRY_TIME) {
            return storedSessionId;
        }

        // Sesión expirada, limpiar
        clearSession();
        return null;
    } catch (error) {
        console.error('Error al cargar sesión:', error);
        return null;
    }
};

/**
 * Limpia la sesión del localStorage
 * @returns {boolean} - true si se limpió correctamente
 */
export const clearSession = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.SESSION_ID);
        localStorage.removeItem(STORAGE_KEYS.SESSION_TIMESTAMP);
        localStorage.removeItem(STORAGE_KEYS.MESSAGES_CACHE);
        return true;
    } catch (error) {
        console.error('Error al limpiar sesión:', error);
        return false;
    }
};

/**
 * Verifica si hay una sesión activa
 * @returns {boolean} - true si hay una sesión activa
 */
export const hasActiveSession = () => {
    return loadSessionId() !== null;
};

/**
 * Obtiene el tiempo restante de la sesión en milisegundos
 * @returns {number} - Milisegundos restantes o 0 si no hay sesión
 */
export const getSessionTimeRemaining = () => {
    try {
        const storedTimestamp = localStorage.getItem(STORAGE_KEYS.SESSION_TIMESTAMP);

        if (!storedTimestamp) {
            return 0;
        }

        const timestamp = parseInt(storedTimestamp, 10);
        const now = Date.now();
        const remaining = SESSION_EXPIRY_TIME - (now - timestamp);

        return remaining > 0 ? remaining : 0;
    } catch (error) {
        console.error('Error al calcular tiempo restante:', error);
        return 0;
    }
};

/**
 * Formatea el tiempo restante de forma legible
 * @returns {string} - Tiempo restante formateado (ej: "23h 45m")
 */
export const getSessionTimeRemainingFormatted = () => {
    const remaining = getSessionTimeRemaining();

    if (remaining === 0) {
        return 'Sin sesión activa';
    }

    const hours = Math.floor(remaining / (60 * 60 * 1000));
    const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));

    if (hours > 0) {
        return `${hours}h ${minutes}m restantes`;
    }

    return `${minutes}m restantes`;
};

/**
 * Opcional: Guarda mensajes en caché
 * @param {Array} messages - Array de mensajes
 */
export const cacheMessages = (messages) => {
    try {
        localStorage.setItem(STORAGE_KEYS.MESSAGES_CACHE, JSON.stringify(messages));
        return true;
    } catch (error) {
        console.error('Error al cachear mensajes:', error);
        return false;
    }
};

/**
 * Opcional: Recupera mensajes desde caché
 * @returns {Array|null} - Array de mensajes o null
 */
export const loadCachedMessages = () => {
    try {
        const cached = localStorage.getItem(STORAGE_KEYS.MESSAGES_CACHE);
        return cached ? JSON.parse(cached) : null;
    } catch (error) {
        console.error('Error al cargar mensajes cacheados:', error);
        return null;
    }
};
