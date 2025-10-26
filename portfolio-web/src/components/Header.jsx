import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${props => props.scrolled ? 
    'rgba(26, 32, 44, 0.95)' : 
    'rgba(26, 32, 44, 0.1)'};
  backdrop-filter: blur(10px);
  z-index: 1000;
  padding: 1rem 0;
  transition: all 0.3s ease;
  border-bottom: ${props => props.scrolled ? 
    '1px solid rgba(251, 191, 36, 0.3)' : 
    '1px solid transparent'};
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #fbbf24;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '🐍';
    font-size: 1.8rem;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(26, 32, 44, 0.98);
    flex-direction: column;
    padding: 2rem;
    gap: 1rem;
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  color: #ffffff;
  text-decoration: none;
  font-weight: 500;
  position: relative;
  transition: color 0.3s ease;
  cursor: pointer;
  font-size: inherit;
  font-family: inherit;
  
  &:hover {
    color: #fbbf24;
  }
  
  &.active {
    color: #fbbf24;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 50%;
    background: #fbbf24;
    transition: all 0.3s ease;
  }
  
  &:hover::after, &.active::after {
    width: 100%;
    left: 0;
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #ffffff;
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    
    if (path === '/proyectos') {
      // Small delay to ensure navigation completes before scrolling
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <HeaderContainer scrolled={scrolled}>
      <Nav>
        <Logo>Joseph Juárez</Logo>
        <NavLinks isOpen={isMenuOpen}>
          <li>
            <NavLink 
              className={location.pathname === '/' ? 'active' : ''}
              onClick={() => handleNavigate('/')}
            >
              Síntesis
            </NavLink>
          </li>
          <li>
            <NavLink 
              className={location.pathname === '/proyectos' ? 'active' : ''}
              onClick={() => handleNavigate('/proyectos')}
            >
              Proyectos
            </NavLink>
          </li>
        </NavLinks>
        <MenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </MenuButton>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
