// src/components/home/TestimonialsSection.jsx
// Aplicando SRP - Componente para mostrar testimonios

import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "María González",
      role: "Paciente",
      comment:
        "Increíble servicio. Pude agendar mi cita en menos de 5 minutos y el doctor fue muy atento.",
      avatar: "MG",
      rating: 5,
    },
    {
      name: "Dr. Carlos Rodríguez",
      role: "Cardiólogo",
      comment:
        "MedTime ha simplificado mi práctica médica. La gestión de citas ahora es mucho más eficiente.",
      avatar: "CR",
      rating: 5,
    },
    {
      name: "Roberto Sánchez",
      role: "Paciente",
      comment:
        "La plataforma es muy intuitiva. Los recordatorios por WhatsApp son un gran plus.",
      avatar: "RS",
      rating: 4,
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Lo que dicen nuestros usuarios
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Miles de pacientes y doctores confían en MedTime
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Quote decoration */}
              <div className="absolute -top-4 -left-4 text-6xl text-teal-100 font-serif">
                "
              </div>

              <div className="relative">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-teal-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 italic mb-6 leading-relaxed">
                  {testimonial.comment}
                </p>

                {/* User info */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
