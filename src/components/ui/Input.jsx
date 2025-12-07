// src/components/ui/Input.jsx
// Aplicando OCP y SRP - Componente reutilizable para inputs

import React from 'react';

const Input = ({
  type = 'text',
  label,
  error,
  helperText,
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  fullWidth = true,
  icon,
  className = '',
  ...props
}) => {
  // Estilos base del input
  const baseInputStyles = 'px-4 py-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2';

  // Estilos condicionales según estado
  const stateStyles = error
    ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
    : 'border-gray-300 focus:border-teal-500 focus:ring-teal-200';

  // Estilos de ancho
  const widthStyle = fullWidth ? 'w-full' : '';

  // Estilos para disabled
  const disabledStyle = disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'bg-white';

  // Estilos con icono
  const iconPaddingStyle = icon ? 'pl-12' : '';

  // Combinar estilos del input
  const inputClasses = `
    ${baseInputStyles}
    ${stateStyles}
    ${widthStyle}
    ${disabledStyle}
    ${iconPaddingStyle}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input container con icono */}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={inputClasses}
          {...props}
        />
      </div>

      {/* Helper text o mensaje de error */}
      {(error || helperText) && (
        <p className={`text-sm mt-1 ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
