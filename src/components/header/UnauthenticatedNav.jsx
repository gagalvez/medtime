// src/components/header/UnauthenticatedNav.jsx
// Aplicando SRP - Navegación para usuarios no autenticados

import React from 'react';
import NavLink from './NavLink';

const UnauthenticatedNav = ({ onMenuClose }) => {
  return (
    <>
      <NavLink to="/login" icon="🔑" onClick={onMenuClose}>
        Inicia sesión
      </NavLink>

      <NavLink to="/signup" icon="📝" onClick={onMenuClose}>
        Regístrate
      </NavLink>
    </>
  );
};

export default UnauthenticatedNav;
