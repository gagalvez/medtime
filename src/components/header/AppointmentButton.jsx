// src/components/header/AppointmentButton.jsx
// Aplicando SRP - Botón CTA para agendar cita

import React from 'react';
import { Link } from 'react-router-dom';

const AppointmentButton = ({ onClick }) => {
  return (
    <li className="mt-4 md:mt-0">
      <Link
        to="/agendar_cita"
        className="bg-cyan-600 hover:bg-white text-white hover:text-cyan-600 font-semibold px-5 py-3 rounded-xl border-2 border-transparent hover:border-cyan-600 no-underline inline-flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg w-full md:w-auto"
        onClick={onClick}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
        <span>Agendar cita</span>
      </Link>
    </li>
  );
};

export default AppointmentButton;
