// src/components/header/MobileMenuButton.jsx
// Aplicando SRP - Componente responsable solo del botón hamburguesa

import React from 'react';

const MobileMenuButton = ({ isActive, onClick }) => {
  return (
    <div className="block cursor-pointer md:hidden" onClick={onClick}>
      <span
        className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
          isActive ? "rotate-45 translate-y-2.5" : ""
        }`}
      ></span>
      <span
        className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
          isActive ? "opacity-0" : ""
        }`}
      ></span>
      <span
        className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
          isActive ? "-rotate-45 -translate-y-2.5" : ""
        }`}
      ></span>
    </div>
  );
};

export default MobileMenuButton;
