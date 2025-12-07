// src/components/home/ServicesSection.jsx
// Aplicando SRP - Componente responsable de mostrar servicios

import React from 'react';

const ServicesSection = () => {
  const services = [
    {
      title: "Consulta General",
      description: "Atención médica completa para toda la familia",
      features: ["Diagnóstico", "Prescripción", "Seguimiento"],
      gradient: "from-teal-500 to-teal-600",
    },
    {
      title: "Especialidades",
      description: "Acceso a más de 20 especialidades médicas",
      features: ["Cardiología", "Dermatología", "Pediatría"],
      gradient: "from-cyan-500 to-teal-600",
    },
    {
      title: "Citas en Línea",
      description: "Agenda tus citas desde cualquier dispositivo",
      features: ["Agenda 24/7", "Recordatorios", "Cancelación fácil"],
      gradient: "from-teal-600 to-cyan-600",
    },
    {
      title: "Historial Digital",
      description: "Acceso seguro a tu historial médico completo",
      features: ["Archivo digital", "Acceso instantáneo", "Privacidad"],
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Servicios que ofrecemos
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Soluciones médicas integrales diseñadas para tu comodidad y bienestar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r ${service.gradient} rounded-t-3xl`}></div>

              <div className="relative">
                <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${service.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className={`w-5 h-5 rounded-full bg-linear-to-br ${service.gradient} flex items-center justify-center mr-3 shrink-0`}>
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
