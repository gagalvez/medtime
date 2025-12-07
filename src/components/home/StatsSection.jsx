// src/components/home/StatsSection.jsx
// Aplicando SRP - Componente responsable de mostrar estadísticas

import React from 'react';

const StatsSection = () => {
  const stats = [
    {
      number: "2,500+",
      label: "Pacientes atendidos",
      gradient: "from-teal-500 to-teal-600",
    },
    {
      number: "50+",
      label: "Doctores especializados",
      gradient: "from-cyan-500 to-teal-600",
    },
    {
      number: "98%",
      label: "Satisfacción pacientes",
      gradient: "from-teal-600 to-cyan-600",
    },
    {
      number: "24/7",
      label: "Soporte disponible",
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
              ></div>
              <div className="relative text-center">
                <div
                  className={`text-4xl md:text-5xl font-bold bg-linear-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}
                >
                  {stat.number}
                </div>
                <p className="text-slate-600 font-medium text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${stat.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
