// src/components/home/Footer.jsx
// Aplicando SRP - Componente para footer

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/icon.png"
                alt="MedTime icon"
                className="w-10 h-auto drop-shadow-sm"
              />
              <span className="text-2xl font-bold">MedTime</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Revolucionando la forma en que accedes a servicios médicos de
              calidad. Tu salud, nuestra prioridad.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4">Enlaces rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/agendar_cita"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Agendar cita
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Iniciar sesión
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-slate-400 hover:text-teal-400 transition-colors"
                >
                  Registrarse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contacto</h3>
            <ul className="space-y-2 text-slate-400">
              <li>Email: info@medtime.com</li>
              <li>Tel: 1234567890</li>
              <li>Soporte 24/7</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>© {currentYear} MedTime. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
