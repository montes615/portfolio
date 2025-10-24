import React from 'react';
import styled from 'styled-components';
import Projects from '../components/Projects';
import ProjectChatbot from '../components/ProjectChatbot';

const ProjectsContainer = styled.div`
  min-height: 100vh;
  padding-top: 80px; // Space for fixed header
`;

const ProjectsPage = () => {
  return (
    <ProjectsContainer>
      <Projects />
      <ProjectChatbot />
    </ProjectsContainer>
  );
};

export default ProjectsPage;
