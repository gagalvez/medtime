// src/components/header/Logo.jsx
// Aplicando SRP - Componente responsable solo del logo y marca

import React from 'react';
import { Link } from 'react-router-dom';

const Logo = ({ onMenuClose }) => {
  return (
    <Link
      to="/"
      className="flex items-center gap-4 no-underline hover:opacity-90 transition-opacity"
      onClick={onMenuClose}
    >
      <img
        src="/icon.png"
        alt="MedTime icon"
        className="w-12 h-auto cursor-pointer drop-shadow-sm"
      />
      <span className="text-white text-xl font-bold tracking-tight">
        MedTime
      </span>
    </Link>
  );
};

export default Logo;
