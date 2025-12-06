// src/components/Toast.jsx
import { useEffect, useState } from 'react';

export const Toast = ({ message, type = 'success', duration = 5000, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const persona = {edad: 30, nombre: 'Juan'};
  console.log(persona.tipoprofesion?.nombre);

  if (!visible) return null;

  const bgColor = {
    success: 'bg-green-100 border-green-400 text-green-800',
    error: 'bg-red-100 border-red-400 text-red-800',
    info: 'bg-blue-100 border-blue-400 text-blue-800',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-800'
  }[type];

  return (
    <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${bgColor} border animate-fade-in`}>
      <div className="flex items-center">
        <span>{message}</span>
        <button 
          onClick={() => {
            setVisible(false);
            onClose?.();
          }} 
          className="ml-4 text-lg"
        >
          ✕
        </button>
      </div>
    </div>
  );
};