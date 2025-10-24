import React, { useState } from 'react';
import styled from 'styled-components';

const ContactSection = styled.section`
  padding: 5rem 0;
  background: rgba(45, 55, 72, 0.1);
  backdrop-filter: blur(10px);
`;

const Container = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  
  @media (min-width: 1800px) {
    max-width: 1800px;
    padding: 0 4rem;
  }
  
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #ffffff 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 4rem;
  width: 100%;
  
  @media (max-width: 1200px) {
    grid-template-columns: 350px 1fr;
    gap: 3rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const InfoCard = styled.div`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(251, 191, 36, 0.1);
  }
`;

const CardTitle = styled.h3`
  color: #fbbf24;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  color: #e2e8f0;
  transition: color 0.3s ease;
  
  &:hover {
    color: #fbbf24;
  }
`;

const ContactLink = styled.a`
  color: inherit;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  &:hover {
    color: #fbbf24;
  }
`;

const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  background: rgba(251, 191, 36, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const ContactForm = styled.form`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(10px);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  color: #fbbf24;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  background: rgba(26, 32, 44, 0.3);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 10px;
  color: #ffffff;
  font-size: 1rem;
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

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem;
  background: rgba(26, 32, 44, 0.3);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 10px;
  color: #ffffff;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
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

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #1a202c;
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const SocialLink = styled.a`
  width: 50px;
  height: 50px;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #fbbf24;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #fbbf24;
    color: #1a202c;
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(251, 191, 36, 0.3);
  }
`;

const StatusMessage = styled.div`
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1rem;
  background: ${props => props.type === 'success' ? 
    'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
  border: 1px solid ${props => props.type === 'success' ? 
    'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
  color: ${props => props.type === 'success' ? '#4ade80' : '#f87171'};
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    setTimeout(() => {
      setStatus({ type: 'success', message: '¡Mensaje enviado correctamente! Te contactaré pronto.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <ContactSection id="contacto">
      <Container>
        <SectionTitle>¡Hablemos!</SectionTitle>
        
        <ContactContent>
          <ContactInfo>
            <InfoCard>
              <CardTitle>
                <span>📞</span>
                Información de Contacto
              </CardTitle>
              
              <ContactItem>
                <IconWrapper>📱</IconWrapper>
                <ContactLink href="tel:5612999781">
                  <div>
                    <div style={{ fontWeight: '600' }}>Teléfono</div>
                    <div>5612999781</div>
                  </div>
                </ContactLink>
              </ContactItem>
              
              <ContactItem>
                <IconWrapper>📧</IconWrapper>
                <ContactLink href="mailto:josephsilvagg@gmail.com">
                  <div>
                    <div style={{ fontWeight: '600' }}>Email</div>
                    <div>josephsilvagg@gmail.com</div>
                  </div>
                </ContactLink>
              </ContactItem>
              
              <ContactItem>
                <IconWrapper>💼</IconWrapper>
                <div>
                  <div style={{ fontWeight: '600' }}>Especialidad</div>
                  <div>Automatización & Python Development</div>
                </div>
              </ContactItem>
              
              <ContactItem>
                <IconWrapper>🌍</IconWrapper>
                <div>
                  <div style={{ fontWeight: '600' }}>Disponibilidad</div>
                  <div>Remoto & Presencial</div>
                </div>
              </ContactItem>
            </InfoCard>

            <InfoCard>
              <CardTitle>
                <span>🚀</span>
                ¿En qué puedo ayudarte?
              </CardTitle>
              <ul style={{ color: '#e2e8f0', listStyle: 'none', paddingLeft: 0 }}>
                <li style={{ marginBottom: '0.8rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#fbbf24' }}>▸</span>
                  Desarrollo de APIs con Python/FastAPI
                </li>
                <li style={{ marginBottom: '0.8rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#fbbf24' }}>▸</span>
                  Automatización de procesos empresariales
                </li>
                <li style={{ marginBottom: '0.8rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#fbbf24' }}>▸</span>
                  Integración de sistemas y bases de datos
                </li>
                <li style={{ marginBottom: '0.8rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#fbbf24' }}>▸</span>
                  Análisis y procesamiento de datos
                </li>
                <li style={{ marginBottom: '0.8rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#fbbf24' }}>▸</span>
                  Desarrollo de aplicaciones móviles
                </li>
              </ul>
            </InfoCard>
          </ContactInfo>

          <ContactForm onSubmit={handleSubmit}>
            {status && (
              <StatusMessage type={status.type}>
                {status.message}
              </StatusMessage>
            )}
            
            <FormGroup>
              <Label htmlFor="name">Nombre *</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Tu nombre completo"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">Email *</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="tu.email@ejemplo.com"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="subject">Asunto</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="¿Sobre qué quieres hablar?"
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="message">Mensaje *</Label>
              <TextArea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Cuéntame sobre tu proyecto o cómo puedo ayudarte..."
                required
              />
            </FormGroup>

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? '⏳ Enviando...' : '🚀 Enviar Mensaje'}
            </SubmitButton>
          </ContactForm>
        </ContactContent>

        <SocialLinks>
          <SocialLink href="https://linkedin.com" target="_blank" title="LinkedIn">
            💼
          </SocialLink>
          <SocialLink href="https://github.com" target="_blank" title="GitHub">
            💻
          </SocialLink>
          <SocialLink href="mailto:josephsilvagg@gmail.com" title="Email">
            📧
          </SocialLink>
          <SocialLink href="tel:5612999781" title="Teléfono">
            📱
          </SocialLink>
        </SocialLinks>
      </Container>
    </ContactSection>
  );
};

export default Contact;
