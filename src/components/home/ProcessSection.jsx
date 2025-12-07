// src/components/home/ProcessSection.jsx
// Aplicando SRP - Componente para mostrar el proceso de agendar

import React from 'react';
import { Link } from 'react-router-dom';

const ProcessSection = () => {
  const processSteps = [
    {
      number: "01",
      title: "Regístrate",
      description: "Crea tu cuenta en menos de 2 minutos",
      gradient: "from-teal-500 to-teal-600",
    },
    {
      number: "02",
      title: "Elige tu doctor",
      description: "Selecciona el especialista que necesites",
      gradient: "from-cyan-500 to-teal-600",
    },
    {
      number: "03",
      title: "Agenda tu cita",
      description: "Escoge la fecha y hora que mejor te convenga",
      gradient: "from-teal-600 to-cyan-600",
    },
    {
      number: "04",
      title: "Confirma y listo",
      description: "Recibe confirmación instantánea",
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Agenda tu cita médica en 4 simples pasos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {processSteps.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white border-2 border-slate-100 rounded-3xl p-8 hover:border-teal-200 transition-all duration-500"
            >
              <div className="relative">
                <div className={`absolute -top-6 -left-6 w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center text-white text-xl font-bold shadow-xl transform rotate-3 group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                  {item.number}
                </div>

                <div className="pt-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-linear-to-r from-slate-300 to-transparent"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-bold rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <span>Comenzar ahora</span>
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
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
