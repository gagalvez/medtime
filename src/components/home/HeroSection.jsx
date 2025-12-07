// src/components/home/HeroSection.jsx
// Aplicando SRP - Componente responsable solo de la sección hero

import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = ({ isAuthenticated }) => {
  return (
    <section
      className="relative overflow-hidden pt-32 pb-20"
      style={{
        backgroundImage: "url(/background.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-teal-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-full px-4 py-2 mb-8 shadow-lg hover:bg-teal-500/30 transition-all">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-cyan-600 text-sm font-medium">
              Sistema de citas médicas inteligente
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-cyan-600 mb-6 leading-tight">
            Tu salud, nuestra{" "}
            <span className="block mt-2 text-transparent bg-clip-text bg-linear-to-r from-teal-400 via-cyan-400 to-emerald-400 animate-gradient">
              prioridad
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-cyan-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Agenda tus citas médicas de forma rápida y sencilla. Accede a los
            mejores especialistas desde cualquier lugar.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <>
                <Link
                  to="/agendar_cita"
                  className="group relative px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-bold rounded-2xl text-lg shadow-2xl shadow-teal-500/50 hover:shadow-teal-500/70 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto"
                >
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Agendar cita ahora
                  </span>
                </Link>

                <Link
                  to="/mis-citas"
                  className="group relative px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-bold rounded-2xl text-lg shadow-2xl shadow-teal-500/50 hover:shadow-teal-500/70 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto"
                >
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    Ver mis citas
                  </span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="group relative px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-bold rounded-2xl text-lg shadow-2xl shadow-teal-500/50 hover:shadow-teal-500/70 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto"
                >
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-2">
                    Comenzar ahora
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                </Link>

                <Link
                  to="/login"
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-cyan-600 font-bold rounded-2xl text-lg hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto"
                >
                  Iniciar sesión
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
