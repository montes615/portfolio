import React, { useState } from 'react';
import styled from 'styled-components';

const ProjectsSection = styled.section`
  padding: 5rem 0;
  background: rgba(26, 32, 44, 0.1);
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

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  background: ${props => props.active ? 
    'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' : 
    'rgba(45, 55, 72, 0.2)'};
  color: ${props => props.active ? '#1a202c' : '#ffffff'};
  border: 1px solid ${props => props.active ? '#fbbf24' : 'rgba(251, 191, 36, 0.3)'};
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? 
      'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' : 
      'rgba(251, 191, 36, 0.1)'};
    transform: translateY(-2px);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  width: 100%;
`;

const ProjectCard = styled.div`
  background: rgba(45, 55, 72, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(251, 191, 36, 0.2);
    border-color: rgba(251, 191, 36, 0.5);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  }
`;

const ProjectIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const ProjectTitle = styled.h3`
  color: #fbbf24;
  font-size: 1.4rem;
  margin-bottom: 1rem;
`;

const ProjectDescription = styled.p`
  color: #e2e8f0;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: rgba(251, 191, 36, 0.1);
  color: #fbbf24;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(251, 191, 36, 0.2);
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  background: rgba(251, 191, 36, 0.1);
  color: #fbbf24;
  padding: 0.7rem 1.2rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  border: 1px solid rgba(251, 191, 36, 0.3);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: #fbbf24;
    color: #1a202c;
    transform: translateY(-2px);
  }
`;

const Impact = styled.div`
  background: rgba(59, 130, 246, 0.1);
  border-left: 3px solid #fbbf24;
  padding: 1rem;
  margin-top: 1rem;
  border-radius: 0 10px 10px 0;
  
  strong {
    color: #fbbf24;
  }
`;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('todos');

  const projects = [
    {
      id: 1,
      title: "Algoritmo 3D Bin Packing",
      description: "Sistema de optimización de empaquetado tridimensional para minimizar el desperdicio de espacio en contenedores y mejorar la eficiencia logística.",
      icon: "📦",
      category: "algoritmos",
      tech: ["Python", "Algoritmos", "Optimización", "3D"],
      impact: "Reducción del 35% en desperdicio de espacio y mejora significativa en tiempos de carga.",
      links: [
        { type: "Detalles", url: "#", icon: "🔍" }
      ]
    },
    {
      id: 2,
      title: "Sistema de Procesos Encolados",
      description: "Arquitectura de cola de procesos para prevenir la saturación de bases de datos y optimizar el rendimiento del sistema bajo alta carga.",
      icon: "⚙️",
      category: "backend",
      tech: ["Python", "FastAPI", "Redis", "PostgreSQL", "Docker"],
      impact: "Prevención del 100% de caídas por saturación y mejora del 60% en tiempo de respuesta.",
      links: [
        { type: "GitHub", url: "#", icon: "🔗" },
        { type: "Demo", url: "#", icon: "🚀" }
      ]
    },
    {
      id: 3,
      title: "Automatización Masiva de Teléfonos",
      description: "Sistema de automatización para activación masiva de dispositivos móviles con integración entre Oracle y SQL Server.",
      icon: "📱",
      category: "automatizacion",
      tech: ["Python", "Oracle", "SQL Server", "API Integration", "Pandas"],
      impact: "Automatización del 100% del proceso manual, reducción de 8 horas a 30 minutos.",
      links: [
        { type: "Caso de Estudio", url: "#", icon: "📊" }
      ]
    },
    {
      id: 4,
      title: "App Móvil B2C E-commerce",
      description: "Aplicación móvil completa con carrito de compras, gestión de usuarios, notificaciones push y sistema de pagos integrado con OpenPay.",
      icon: "🛒",
      category: "mobile",
      tech: ["React Native", "Node.js", "MongoDB", "OpenPay", "Push Notifications"],
      impact: "Plataforma completa B2C con procesamiento seguro de pagos y experiencia de usuario optimizada.",
      links: [
        { type: "PlayStore", url: "#", icon: "📱" },
        { type: "GitHub", url: "#", icon: "🔗" }
      ]
    },
    {
      id: 5,
      title: "Dashboard de Análisis de Datos",
      description: "Plataforma de visualización y análisis de grandes volúmenes de datos con métricas en tiempo real y reportes automatizados.",
      icon: "📊",
      category: "analytics",
      tech: ["Python", "Pandas", "FastAPI", "React", "PostgreSQL", "Chart.js"],
      impact: "Procesamiento de +1M registros diarios con visualizaciones en tiempo real.",
      links: [
        { type: "Demo", url: "#", icon: "🚀" },
        { type: "Documentación", url: "#", icon: "📚" }
      ]
    },
    {
      id: 6,
      title: "API de Integración de Sistemas",
      description: "API robusta para integración entre múltiples sistemas empresariales con manejo de errores, retry logic y monitoreo.",
      icon: "🔗",
      category: "backend",
      tech: ["FastAPI", "Pydantic", "SQLModel", "Redis", "Celery", "Docker"],
      impact: "Integración exitosa de 5 sistemas empresariales con 99.9% de uptime.",
      links: [
        { type: "API Docs", url: "#", icon: "📖" },
        { type: "GitHub", url: "#", icon: "🔗" }
      ]
    }
  ];

  const categories = [
    { id: 'todos', label: 'Todos', icon: '🚀' },
    { id: 'backend', label: 'Backend', icon: '⚙️' },
    { id: 'mobile', label: 'Mobile', icon: '📱' },
    { id: 'algoritmos', label: 'Algoritmos', icon: '🧮' },
    { id: 'automatizacion', label: 'Automatización', icon: '🤖' },
    { id: 'analytics', label: 'Analytics', icon: '📊' }
  ];

  const filteredProjects = activeFilter === 'todos' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <ProjectsSection id="proyectos">
      <Container>
        <SectionTitle>Mis Proyectos</SectionTitle>
        
        <FilterButtons>
          {categories.map(category => (
            <FilterButton
              key={category.id}
              active={activeFilter === category.id}
              onClick={() => setActiveFilter(category.id)}
            >
              <span style={{ marginRight: '0.5rem' }}>{category.icon}</span>
              {category.label}
            </FilterButton>
          ))}
        </FilterButtons>

        <ProjectsGrid>
          {filteredProjects.map(project => (
            <ProjectCard key={project.id}>
              <ProjectIcon>{project.icon}</ProjectIcon>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              
              <TechStack>
                {project.tech.map((tech, index) => (
                  <TechTag key={index}>{tech}</TechTag>
                ))}
              </TechStack>

              <Impact>
                <strong>Impacto:</strong> {project.impact}
              </Impact>

              <ProjectLinks>
                {project.links.map((link, index) => (
                  <ProjectLink key={index} href={link.url}>
                    <span>{link.icon}</span>
                    {link.type}
                  </ProjectLink>
                ))}
              </ProjectLinks>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
