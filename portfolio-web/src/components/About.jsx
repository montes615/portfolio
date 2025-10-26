import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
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

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 4rem;
  align-items: start;
  width: 100%;
  
  @media (max-width: 1200px) {
    grid-template-columns: 300px 1fr;
    gap: 3rem;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProfileCard = styled.div`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  backdrop-filter: blur(10px);
`;

const Avatar = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  margin: 0 auto 1.5rem;
  box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
`;

const ContactInfo = styled.div`
  margin-top: 1.5rem;
  text-align: left;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
  color: #e2e8f0;
`;

const AboutText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  min-width: 0;
`;

const ExperienceCard = styled.div`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 15px;
  padding: 2rem;
  backdrop-filter: blur(10px);
`;

const CardTitle = styled.h3`
  color: #fbbf24;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Description = styled.p`
  color: #e2e8f0;
  line-height: 1.8;
  margin-bottom: 1.5rem;
`;

const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
  width: 100%;
`;

const TechCategory = styled.div`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 10px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
`;

const CategoryTitle = styled.h4`
  color: #fbbf24;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TechList = styled.ul`
  list-style: none;
  
  li {
    color: #e2e8f0;
    margin-bottom: 0.5rem;
    padding-left: 1rem;
    position: relative;
    
    &::before {
      content: '▸';
      position: absolute;
      left: 0;
      color: #fbbf24;
    }
  }
`;

const HighlightProjects = styled.div`
  margin-top: 1.5rem;
`;

const ProjectList = styled.ul`
  list-style: none;
  
  li {
    color: #e2e8f0;
    margin-bottom: 0.8rem;
    padding-left: 1.5rem;
    position: relative;
    
    &::before {
      content: '🚀';
      position: absolute;
      left: 0;
    }
  }
`;

const About = () => {
  return (
    <AboutSection id="sobre-mi">
      <Container>
        <SectionTitle>Sobre Mí</SectionTitle>
        <AboutContent>
          <ProfileCard>
            <Avatar>👨‍💻</Avatar>
            <h3 style={{ color: '#fbbf24', marginBottom: '1rem' }}>
              Joseph Alberto Juárez Silva
            </h3>
            <p style={{ color: '#93c5fd', marginBottom: '1rem' }}>
              Especialista Técnico en TI
            </p>
            <ContactInfo>
              <ContactItem>
                <span>📱</span>
                <span>5612999781</span>
              </ContactItem>
              <ContactItem>
                <span>📧</span>
                <span>josephsilvagg@gmail.com</span>
              </ContactItem>
              <ContactItem>
                <span>💼</span>
                <span>4+ años de experiencia</span>
              </ContactItem>
            </ContactInfo>
          </ProfileCard>

          <AboutText>
            <ExperienceCard>
              <CardTitle>
                <span>🎯</span>
                Mi Experiencia
              </CardTitle>
              <Description>
                Programador con 4 años de experiencia, especializado en la automatización 
                de procesos repetitivos enfocado en funcionalidad y buen performance. 
                Especialista Técnico en TI con experiencia en el desarrollo de soluciones 
                eficientes para problemas complejos, enfocado en optimización de procesos, 
                integración de sistemas y análisis de datos a gran escala.
              </Description>
              <Description>
                Domino Python (FastAPI, Pandas) para la creación de APIs y procesamiento 
                de grandes volúmenes de información, con un enfoque en rendimiento y escalabilidad. 
                Mi experiencia incluye llevar a equipos a adoptar mejores prácticas tecnológicas 
                y lograr una reducción significativa en tiempos de procesamiento.
              </Description>
              <Description>
                Habilidades en el uso de IA para mejorar la calidad del desarrollo y el tiempo que lleva 
                implementar nuevas funcionalidades y procesos completos.
              </Description>
            </ExperienceCard>

            <ExperienceCard>
              <CardTitle>
                <span>🚀</span>
                Proyectos Destacados
              </CardTitle>
              <HighlightProjects>
                <ProjectList>
                  <li><strong>Algoritmo 3D Bin Packing:</strong> Optimización de empaquetado para reducir desperdicio</li>
                  <li><strong>Sistema de Procesos Encolados:</strong> Prevención de saturación en bases de datos</li>
                  <li><strong>Automatización Masiva:</strong> Activación de teléfonos con integración Oracle–SQL Server</li>
                  <li><strong>App Móvil B2C:</strong> React Native con carrito de compras y pagos en línea (OpenPay)</li>
                  <li><strong>Versionamiento automático:</strong> Implementación de versionamiento automático con Git y Gitea</li>
                </ProjectList>
              </HighlightProjects>
            </ExperienceCard>
          </AboutText>
        </AboutContent>

        <TechGrid>
          <TechCategory>
            <CategoryTitle>
              <span>🗄️</span>
              Bases de Datos
            </CategoryTitle>
            <TechList>
              <li>PostgreSQL</li>
              <li>MySQL</li>
              <li>SQL Server</li>
              <li>Oracle</li>
            </TechList>
          </TechCategory>

          <TechCategory>
            <CategoryTitle>
              <span>🐍</span>
              Python
            </CategoryTitle>
            <TechList>
              <li>Vanilla Python</li>
              <li>Flask</li>
              <li>FastAPI</li>
              <li>Pandas</li>
              <li>Pydantic</li>
              <li>SQLModel</li>
            </TechList>
          </TechCategory>

          <TechCategory>
            <CategoryTitle>
              <span>⚛️</span>
              Frontend
            </CategoryTitle>
            <TechList>
              <li>JavaScript</li>
              <li>React</li>
              <li>React Native</li>
            </TechList>
          </TechCategory>

          <TechCategory>
            <CategoryTitle>
              <span>⚙️</span>
              Otros
            </CategoryTitle>
            <TechList>
              <li>PHP (Vanilla)</li>
              <li>Linux Servers</li>
              <li>Git</li>
              <li>API Development</li>
              <li>Docker</li>
              <li>Docker Compose</li>
            </TechList>
          </TechCategory>
        </TechGrid>
      </Container>
    </AboutSection>
  );
};

export default About;
