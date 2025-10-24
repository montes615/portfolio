import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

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
  height: 500px;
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
  line-height: 1.5;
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
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    "¿Cómo funciona el algoritmo 3D Bin Packing?",
    "¿Qué tecnologías usa el sistema de procesos encolados?",
    "¿Cuál fue el mayor desafío en la app móvil B2C?",
    "¿Qué bases de datos maneja Joseph?",
    "¿Cómo logró la automatización masiva?",
    "¿Qué frameworks de Python domina?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const simulateTyping = () => {
    setIsTyping(true);
    // Simular tiempo de respuesta de IA (1-3 segundos)
    const typingTime = Math.random() * 2000 + 1000;
    
    setTimeout(() => {
      setIsTyping(false);
    }, typingTime);
  };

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
    
    simulateTyping();
    
    try {
      // Simular llamada a API (endpoint ficticio por ahora)
      const response = await simulateAPICall(userMessage.text);
      
      setTimeout(() => {
        const botResponse = {
          id: Date.now() + 1,
          text: response,
          isUser: false,
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botResponse]);
        setIsLoading(false);
      }, Math.random() * 2000 + 1000);
      
    } catch (error) {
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

  const simulateAPICall = async (question) => {
    // Simulación de respuestas inteligentes basadas en palabras clave
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('3d bin packing') || lowerQuestion.includes('empaquetado')) {
      return "El algoritmo 3D Bin Packing de Joseph es una solución optimizada para el problema de empaquetado tridimensional. Utiliza algoritmos heurísticos avanzados para minimizar el desperdicio de espacio en contenedores, logrando una reducción del 35% en desperdicio. Está implementado en Python con optimizaciones de performance y maneja restricciones de peso, volumen y orientación de objetos.";
    }
    
    if (lowerQuestion.includes('procesos encolados') || lowerQuestion.includes('cola')) {
      return "El sistema de procesos encolados está construido con Python, FastAPI, Redis como broker de mensajes y PostgreSQL. Utiliza Celery para el procesamiento asíncrono y Docker para containerización. La arquitectura previene la saturación de la base de datos distribuyendo la carga y procesando las tareas en segundo plano, logrando una mejora del 60% en tiempo de respuesta.";
    }
    
    if (lowerQuestion.includes('app móvil') || lowerQuestion.includes('react native')) {
      return "La aplicación móvil B2C está desarrollada en React Native con Node.js como backend, MongoDB para la base de datos, y OpenPay para procesamiento de pagos. Incluye funcionalidades completas de e-commerce: carrito de compras, gestión de usuarios, notificaciones push, y un sistema de pagos seguro. El mayor desafío fue optimizar el rendimiento para grandes catálogos de productos.";
    }
    
    if (lowerQuestion.includes('bases de datos') || lowerQuestion.includes('sql')) {
      return "Joseph maneja múltiples sistemas de bases de datos: PostgreSQL (su favorita para proyectos nuevos), MySQL, SQL Server y Oracle. Tiene experiencia en optimización de queries, diseño de esquemas, migración de datos, y integración entre diferentes sistemas de BD. Ha trabajado especialmente en proyectos de integración Oracle-SQL Server.";
    }
    
    if (lowerQuestion.includes('automatización') || lowerQuestion.includes('teléfonos')) {
      return "La automatización masiva de activación de teléfonos integra Oracle y SQL Server usando Python con librerías como cx_Oracle y pyodbc. El sistema procesa miles de dispositivos simultáneamente, con manejo de errores robusto y logs detallados. Redujo un proceso manual de 8 horas a solo 30 minutos, automatizando completamente la activación masiva.";
    }
    
    if (lowerQuestion.includes('python') || lowerQuestion.includes('frameworks')) {
      return "Joseph domina múltiples frameworks de Python: FastAPI para APIs modernas y rápidas, Flask para aplicaciones web ligeras, Pandas para análisis de datos, Pydantic para validación de datos, y SQLModel para ORM con tipado estático. También tiene experiencia con Celery, SQLAlchemy, y diversas librerías de ciencia de datos.";
    }
    
    // Respuesta genérica para otras preguntas
    return "Esa es una excelente pregunta sobre los proyectos de Joseph. Basándome en su experiencia de 4+ años, puedo decirte que se especializa en automatización de procesos, desarrollo de APIs con Python/FastAPI, y análisis de datos. Sus proyectos destacan por su enfoque en performance, escalabilidad y solución de problemas complejos. ¿Hay algún aspecto técnico específico que te gustaría conocer más?";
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
              <div>Asistente de Proyectos - Joseph Silva</div>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                Especialista en Python & Automatización
              </div>
            </div>
          </ChatHeader>
          
          <ChatMessages>
            {messages.map((message) => (
              <Message key={message.id} isUser={message.isUser}>
                <MessageBubble isUser={message.isUser}>
                  {message.text}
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
