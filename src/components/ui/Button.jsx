// src/components/ui/Button.jsx
// Aplicando OCP (Open/Closed Principle) y SRP (Single Responsibility Principle)
// Este componente es cerrado para modificación pero abierto para extensión mediante props

import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  ...props
}) => {
  // Definir estilos base que siempre aplican
  const baseStyles = 'font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2';

  // Estilos según variante (siguiendo OCP - extendible sin modificar el código base)
  const variantStyles = {
    primary: 'bg-linear-to-r from-teal-600 to-cyan-600 text-white hover:from-teal-700 hover:to-cyan-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5',
    secondary: 'bg-white text-teal-600 border-2 border-teal-600 hover:bg-teal-50',
    outline: 'bg-transparent text-teal-600 border-2 border-teal-600 hover:bg-teal-50',
    ghost: 'bg-transparent text-teal-600 hover:bg-teal-50',
    danger: 'bg-linear-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg',
    success: 'bg-linear-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg',
  };

  // Estilos según tamaño
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Estilo para ancho completo
  const widthStyle = fullWidth ? 'w-full' : '';

  // Estilo para disabled
  const disabledStyle = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';

  // Combinar todos los estilos
  const buttonClasses = `
    ${baseStyles}
    ${variantStyles[variant] || variantStyles.primary}
    ${sizeStyles[size] || sizeStyles.md}
    ${widthStyle}
    ${disabledStyle}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
