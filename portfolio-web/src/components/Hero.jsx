import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 0 2rem;
  
  @media (min-width: 1800px) {
    max-width: 1800px;
    padding: 0 4rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
    padding: 0 1rem;
  }
`;

const TextContent = styled.div`
  animation: ${fadeInUp} 1s ease;
  width: 100%;
  max-width: none;
`;

const Greeting = styled.p`
  color: #fbbf24;
  font-size: 1.2rem;
  margin-bottom: 1rem;
  font-weight: 500;
`;

const Name = styled.h1`
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Title = styled.h2`
  font-size: 1.5rem;
  color: #93c5fd;
  margin-bottom: 1.5rem;
  font-weight: 400;
  
  @media (max-width: 768px) {
    font-size: 1.3rem;
  }
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  color: #e2e8f0;
  width: 100%;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: #1a202c;
  padding: 1rem 2rem;
  border-radius: 50px;
  border: none;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
  cursor: pointer;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
  }
`;

const SecondaryButton = styled.a`
  border: 2px solid #fbbf24;
  color: #fbbf24;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #fbbf24;
    color: #1a202c;
    transform: translateY(-2px);
  }
`;

const VisualContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeInUp} 1s ease 0.3s both;
`;

const PythonIcon = styled.div`
  font-size: 15rem;
  animation: ${float} 6s ease-in-out infinite;
  filter: drop-shadow(0 10px 20px rgba(251, 191, 36, 0.3));
  
  @media (max-width: 768px) {
    font-size: 8rem;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
`;

const TechBadge = styled.span`
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.3);
  color: #fbbf24;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
`;

const Hero = () => {
  const navigate = useNavigate();

  const handleProjectsClick = () => {
    navigate('/proyectos');
    // Small delay to ensure navigation completes before scrolling
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <HeroSection id="inicio">
      <HeroContent>
        <TextContent>
          <Greeting>👋 Hola, soy</Greeting>
          <Name>Joseph Alberto Juárez Silva</Name>
          <Title>Desarrollador Python & Especialista en Automatización</Title>
          <Description>
            Programador con 4 años de experiencia especializado en automatización 
            de procesos, desarrollo de APIs con FastAPI y análisis de datos. 
            Enfocado en soluciones eficientes y escalables.
          </Description>
          <ButtonGroup>
            <PrimaryButton onClick={handleProjectsClick}>Ver Proyectos</PrimaryButton>
            <SecondaryButton href="#contacto">Contacto</SecondaryButton>
          </ButtonGroup>
          <TechStack>
            <TechBadge>Python</TechBadge>
            <TechBadge>FastAPI</TechBadge>
            <TechBadge>React</TechBadge>
            <TechBadge>PostgreSQL</TechBadge>
            <TechBadge>Pandas</TechBadge>
          </TechStack>
        </TextContent>
        <VisualContent>
          <PythonIcon>🐍</PythonIcon>
        </VisualContent>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
