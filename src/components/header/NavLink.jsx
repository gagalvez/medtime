// src/components/header/NavLink.jsx
// Aplicando SRP - Componente reutilizable para enlaces de navegación

import React from 'react';
import { Link } from 'react-router-dom';

const NavLink = ({ to, icon, children, onClick }) => {
  return (
    <li>
      <Link
        to={to}
        className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
        onClick={onClick}
      >
        {icon && <span className="md:hidden">{icon}</span>}
        <span>{children}</span>
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
      </Link>
    </li>
  );
};

export default NavLink;
