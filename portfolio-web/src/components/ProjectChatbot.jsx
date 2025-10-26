import { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { API_ENDPOINTS } from '../config/api';
import { 
  loadSessionId, 
  saveSessionId, 
  clearSession as clearStoredSession,
} from '../utils/sessionStorage';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const ChatbotSection = styled.section`
  padding: 5rem 0;
  background: rgba(26, 32, 44, 0.3);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(251, 191, 36, 0.2);
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  
  @media (min-width: 1600px) {
    max-width: 1400px;
    padding: 0 6rem;
  }
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SectionSubtitle = styled.p`
  text-align: center;
  color: #e2e8f0;
  font-size: 1.1rem;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ChatContainer = styled.div`
  background: rgba(45, 55, 72, 0.3);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  height: 800px;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #1a202c;
  padding: 1rem 1.5rem;
  border-radius: 20px 20px 0 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
`;

const BotAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: rgba(26, 32, 44, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
`;

const ChatMessages = styled.div`
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(45, 55, 72, 0.3);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(251, 191, 36, 0.5);
    border-radius: 3px;
  }
`;

const Message = styled.div`
  display: flex;
  justify-content: ${props => props.isUser ? 'flex-end' : 'flex-start'};
  animation: ${fadeInUp} 0.3s ease;
`;

const MessageBubble = styled.div`
  max-width: 70%;
  padding: 1rem 1.5rem;
  border-radius: ${props => props.isUser ? '20px 20px 5px 20px' : '20px 20px 20px 5px'};
  background: ${props => props.isUser 
    ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' 
    : 'rgba(45, 55, 72, 0.8)'};
  color: ${props => props.isUser ? '#1a202c' : '#ffffff'};
  border: ${props => props.isUser ? 'none' : '1px solid rgba(251, 191, 36, 0.3)'};
  word-wrap: break-word;
  line-height: 1.6;
  
  /* Estilos para Markdown */
  p {
    margin: 0.5rem 0;
    &:first-child {
      margin-top: 0;
    }
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  /* Títulos */
  h1, h2, h3, h4, h5, h6 {
    color: ${props => props.isUser ? '#1a202c' : '#fbbf24'};
    margin: 1rem 0 0.5rem 0;
    font-weight: 700;
    &:first-child {
      margin-top: 0;
    }
  }
  
  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.3rem; }
  h3 { font-size: 1.1rem; }
  
  /* Listas */
  ul, ol {
    margin: 0.5rem 0;
    padding-left: 1.5rem;
  }
  
  li {
    margin: 0.3rem 0;
    line-height: 1.5;
  }
  
  ul li::marker {
    color: #fbbf24;
  }
  
  /* Negritas */
  strong {
    color: ${props => props.isUser ? '#1a202c' : '#fbbf24'};
    font-weight: 700;
  }
  
  /* Cursivas */
  em {
    font-style: italic;
    color: ${props => props.isUser ? '#1a202c' : '#e2e8f0'};
  }
  
  /* Código inline */
  code {
    background: ${props => props.isUser 
      ? 'rgba(26, 32, 44, 0.2)' 
      : 'rgba(251, 191, 36, 0.1)'};
    color: ${props => props.isUser ? '#1a202c' : '#fbbf24'};
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
    font-size: 0.9em;
  }
  
  /* Bloques de código */
  pre {
    background: ${props => props.isUser 
      ? 'rgba(26, 32, 44, 0.3)' 
      : 'rgba(0, 0, 0, 0.3)'};
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    margin: 0.5rem 0;
    
    code {
      background: none;
      padding: 0;
      color: ${props => props.isUser ? '#1a202c' : '#e2e8f0'};
    }
  }
  
  /* Enlaces */
  a {
    color: ${props => props.isUser ? '#1a202c' : '#fbbf24'};
    text-decoration: underline;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 0.8;
    }
  }
  
  /* Blockquotes */
  blockquote {
    border-left: 3px solid #fbbf24;
    padding-left: 1rem;
    margin: 0.5rem 0;
    font-style: italic;
    opacity: 0.9;
  }
  
  /* Tablas */
  table {
    border-collapse: collapse;
    width: 100%;
    margin: 0.5rem 0;
    font-size: 0.9em;
  }
  
  th, td {
    border: 1px solid ${props => props.isUser 
      ? 'rgba(26, 32, 44, 0.2)' 
      : 'rgba(251, 191, 36, 0.2)'};
    padding: 0.5rem;
    text-align: left;
  }
  
  th {
    background: ${props => props.isUser 
      ? 'rgba(26, 32, 44, 0.2)' 
      : 'rgba(251, 191, 36, 0.1)'};
    font-weight: 700;
    color: ${props => props.isUser ? '#1a202c' : '#fbbf24'};
  }
  
  /* Líneas horizontales */
  hr {
    border: none;
    border-top: 1px solid ${props => props.isUser 
      ? 'rgba(26, 32, 44, 0.2)' 
      : 'rgba(251, 191, 36, 0.2)'};
    margin: 1rem 0;
  }
`;

const TypingIndicator = styled.div`
  display: flex;
  justify-content: flex-start;
  
  div {
    background: rgba(45, 55, 72, 0.8);
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: 20px 20px 20px 5px;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    
    span {
      width: 8px;
      height: 8px;
      background: #fbbf24;
      border-radius: 50%;
      animation: ${pulse} 1.4s ease-in-out infinite;
      
      &:nth-child(1) { animation-delay: 0s; }
      &:nth-child(2) { animation-delay: 0.2s; }
      &:nth-child(3) { animation-delay: 0.4s; }
    }
  }
`;

const ChatInputContainer = styled.div`
  padding: 1.5rem;
  border-top: 1px solid rgba(251, 191, 36, 0.2);
`;

const ChatInputForm = styled.form`
  display: flex;
  gap: 1rem;
  align-items: flex-end;
`;

const ChatInput = styled.textarea`
  flex: 1;
  background: rgba(26, 32, 44, 0.5);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 15px;
  padding: 1rem;
  color: #ffffff;
  font-size: 1rem;
  resize: none;
  min-height: 50px;
  max-height: 120px;
  font-family: inherit;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #fbbf24;
    box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.2);
  }
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

const SendButton = styled.button`
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #1a202c;
  border: none;
  border-radius: 15px;
  padding: 1rem 1.5rem;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(251, 191, 36, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const QuickQuestions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const QuickButton = styled.button`
  background: rgba(251, 191, 36, 0.1);
  color: #fbbf24;
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(251, 191, 36, 0.2);
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ResetButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  
  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SessionIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  background: rgba(26, 32, 44, 0.3);
  border-radius: 10px;
  font-size: 0.85rem;
  
  span {
    color: ${props => props.hasSession ? '#10b981' : '#94a3b8'};
    display: flex;
    align-items: center;
    gap: 0.3rem;
    
    &::before {
      content: '●';
      font-size: 0.6rem;
    }
  }
`;

const ProjectChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "¡Hola! 👋 Soy el asistente de proyectos de Joseph. Puedes preguntarme sobre cualquiera de sus proyectos: tecnologías utilizadas, desafíos técnicos, impacto logrado, arquitectura, y más. ¿En qué proyecto estás interesado?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  const sessionIdRef = useRef(sessionId);

  // Cargar session_id desde localStorage al montar el componente
  useEffect(() => {
    const storedSessionId = loadSessionId();
    console.log(storedSessionId)
    if (storedSessionId) {
      setSessionId(storedSessionId);
    }
  }, []);

  // Guardar session_id en localStorage cada vez que cambie
  useEffect(() => {
    if (sessionId) {
      saveSessionId(sessionId);
      if (!sessionIdRef.current && sessionId) loadConversationHistory(sessionId);
      sessionIdRef.current = sessionId;
    }
  }, [sessionId]);

  const loadConversationHistory = async (sessionId) => {
    try {
      const response = await fetch(API_ENDPOINTS.HISTORY(sessionId));
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.history && Array.isArray(data.history) && data.history.length > 0) {
        let idx = 1;
        data.history.forEach(el => {
          setMessages(prev => [...prev, 
            {
              id: Date.now() + idx++,
              text: el.user_question,
              isUser: true,
              timestamp: new Date() + idx
            }, {
              id: Date.now() + idx++,
              text: el.assistant_answer,
              isUser: false,
              timestamp: new Date() + idx
            }
          ])
        });
      }
    } catch (error) {
      console.error('Error al cargar el historial de conversación:', error);
    }
  }

  // Función para limpiar la sesión
  const clearSession = () => {
    const cleared = clearStoredSession();
    if (cleared) {
      setSessionId(null);
      console.log('🗑️ Sesión limpiada');
    }
  };

  // Función para reiniciar la conversación
  const handleResetConversation = () => {
    if (window.confirm('¿Estás seguro de que quieres reiniciar la conversación? Se perderá el contexto actual.')) {
      clearSession();
      setMessages([
        {
          id: 1,
          text: "¡Hola! 👋 Soy el asistente de proyectos de Joseph. Puedes preguntarme sobre cualquiera de sus proyectos: tecnologías utilizadas, desafíos técnicos, impacto logrado, arquitectura, y más. ¿En qué proyecto estás interesado?",
          isUser: false,
          timestamp: new Date()
        }
      ]);
      console.log('🔄 Conversación reiniciada');
    }
  };

  const quickQuestions = [
    "¿Cuáles son los proyectos disponibles?",
    "¿Qué tecnologías usa el E-commerce?",
    "¿Cómo funciona la plataforma de aprendizaje?",
    "¿Qué características tiene el sistema de tareas?",
    "¿Cuál fue el mayor desafío técnico?",
    "¿Qué stack de tecnologías se utilizó?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setIsTyping(true);
    
    try {
      // Llamada real a la API
      const response = await fetch(API_ENDPOINTS.ASK, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: userMessage.text,
          session_id: sessionId // Enviar session_id si existe
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Guardar el session_id recibido para futuras peticiones
      if (data.session_id) {
        setSessionId(data.session_id);
        
        // Log del estado de la sesión
        if (data.status === 'renewed') {
          console.log('🆕 Nueva sesión creada:', data.session_id);
        } else if (data.status === 'existing') {
          console.log('♻️ Sesión existente mantenida:', data.session_id);
        }
      }
      
      setIsTyping(false);
      
      const botResponse = {
        id: Date.now() + 1,
        text: data.answer,
        isUser: false,
        timestamp: new Date(),
        status: data.status // 'renewed' o 'existing'
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
      
    } catch (error) {
      console.error('Error al llamar a la API:', error);
      setIsTyping(false);
      setIsLoading(false);
      
      const errorResponse = {
        id: Date.now() + 1,
        text: "Lo siento, hubo un problema al procesar tu pregunta. Por favor, intenta de nuevo o contacta directamente a Joseph.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    }
  };

  const handleQuickQuestion = (question) => {
    setInputValue(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <ChatbotSection>
      <Container>
        <SectionTitle>🤖 Asistente de Proyectos</SectionTitle>
        <SectionSubtitle>
          Pregúntame sobre cualquier proyecto de Joseph: tecnologías, desafíos, 
          arquitectura, impacto y más detalles técnicos.
        </SectionSubtitle>
        
        <ChatContainer>
          <ChatHeader>
            <BotAvatar>🤖</BotAvatar>
            <div>
              <div>Asistente de Proyectos - Joseph Júarez</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                Especialista en Python & Automatización
              </div>
            </div>
          </ChatHeader>
          
          <ChatMessages>
            {messages.map((message) => (
              <Message key={message.id} isUser={message.isUser}>
                <MessageBubble isUser={message.isUser}>
                  {message.isUser ? (
                    // Mensajes del usuario sin Markdown
                    message.text
                  ) : (
                    // Mensajes del bot con Markdown
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.text}
                    </ReactMarkdown>
                  )}
                </MessageBubble>
              </Message>
            ))}
            
            {isTyping && (
              <TypingIndicator>
                <div>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </TypingIndicator>
            )}
            <div ref={messagesEndRef} />
          </ChatMessages>
          
          <ChatInputContainer>
            <SessionIndicator hasSession={!!sessionId}>
              <span>
                {sessionId ? 'Sesión activa (contexto guardado)' : 'Nueva sesión'}
              </span>
              {sessionId && (
                <ResetButton 
                  onClick={handleResetConversation}
                  disabled={isLoading}
                  type="button"
                >
                  🔄 Reiniciar conversación
                </ResetButton>
              )}
            </SessionIndicator>
            
            <QuickQuestions>
              {quickQuestions.map((question, index) => (
                <QuickButton
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  disabled={isLoading}
                >
                  {question}
                </QuickButton>
              ))}
            </QuickQuestions>
            
            <ChatInputForm onSubmit={handleSubmit}>
              <ChatInput
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Pregunta sobre cualquier proyecto (ej: ¿Cómo funciona el algoritmo 3D Bin Packing?)"
                disabled={isLoading}
                rows={1}
              />
              <SendButton type="submit" disabled={!inputValue.trim() || isLoading}>
                <span>🚀</span>
                Enviar
              </SendButton>
            </ChatInputForm>
          </ChatInputContainer>
        </ChatContainer>
      </Container>
    </ChatbotSection>
  );
};

export default ProjectChatbot;
