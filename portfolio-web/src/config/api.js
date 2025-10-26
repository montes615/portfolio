/**
 * API Configuration
 * En Vite, las variables de entorno deben tener el prefijo VITE_
 * y se acceden mediante import.meta.env
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export const API_ENDPOINTS = {
    // Endpoint principal para hacer preguntas al chatbot
    ASK: `${API_BASE_URL}/ask`,

    // Endpoint para obtener el historial de una sesión
    HISTORY: (sessionId) => `${API_BASE_URL}/history/${sessionId}`,

};

export default API_BASE_URL;
