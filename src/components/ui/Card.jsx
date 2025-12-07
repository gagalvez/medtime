// src/components/ui/Card.jsx
// Aplicando OCP y SRP - Componente reutilizable para tarjetas

import React from 'react';

const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  shadow = true,
  hover = false,
  className = '',
  ...props
}) => {
  // Estilos base
  const baseStyles = 'rounded-xl transition-all duration-300';

  // Variantes de tarjetas
  const variantStyles = {
    default: 'bg-white border border-gray-200',
    gradient: 'bg-linear-to-br from-teal-500 to-cyan-600 text-white',
    teal: 'bg-linear-to-r from-teal-500 to-teal-600 text-white',
    cyan: 'bg-linear-to-r from-cyan-500 to-teal-600 text-white',
    emerald: 'bg-linear-to-r from-teal-600 to-cyan-600 text-white',
    glass: 'bg-white/10 backdrop-blur-md border border-white/20',
  };

  // Estilos de padding
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  // Sombra
  const shadowStyle = shadow ? 'shadow-lg' : '';

  // Hover effect
  const hoverStyle = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';

  // Combinar estilos
  const cardClasses = `
    ${baseStyles}
    ${variantStyles[variant] || variantStyles.default}
    ${paddingStyles[padding] || paddingStyles.md}
    ${shadowStyle}
    ${hoverStyle}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
