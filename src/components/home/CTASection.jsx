// src/components/home/CTASection.jsx
// Aplicando SRP - Componente para call-to-action final

import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 rounded-3xl transform rotate-1"></div>

          <div className="relative bg-linear-to-r from-teal-600 to-cyan-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para empezar?
            </h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de pacientes que ya confían en MedTime para su
              atención médica
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 bg-white text-teal-600 font-bold rounded-2xl text-lg shadow-xl hover:shadow-2xl hover:bg-teal-50 transition-all duration-300 transform hover:-translate-y-1"
              >
                Crear cuenta gratis
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-teal-700 text-white font-bold rounded-2xl text-lg border-2 border-white/30 hover:bg-teal-800 transition-all duration-300 transform hover:-translate-y-1"
              >
                Iniciar sesión
              </Link>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
