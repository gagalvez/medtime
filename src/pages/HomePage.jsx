// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();

  // Estadísticas de ejemplo
  const stats = [
    {
      number: "2,500+",
      label: "Pacientes atendidos",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      number: "50+",
      label: "Doctores especializados",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      number: "98%",
      label: "Satisfacción pacientes",
      gradient: "from-pink-500 to-rose-600",
    },
    {
      number: "24/7",
      label: "Soporte disponible",
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  // Servicios
  const services = [
    {
      title: "Consulta General",
      description: "Atención médica completa para toda la familia",
      features: ["Diagnóstico", "Prescripción", "Seguimiento"],
      gradient: "from-violet-500 to-purple-600",
    },
    {
      title: "Especialidades",
      description: "Acceso a más de 20 especialidades médicas",
      features: ["Cardiología", "Dermatología", "Pediatría"],
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      title: "Citas en Línea",
      description: "Agenda tus citas desde cualquier dispositivo",
      features: ["Agenda 24/7", "Recordatorios", "Cancelación fácil"],
      gradient: "from-pink-500 to-rose-600",
    },
    {
      title: "Historial Digital",
      description: "Acceso seguro a tu historial médico completo",
      features: ["Archivo digital", "Acceso instantáneo", "Privacidad"],
      gradient: "from-emerald-500 to-teal-600",
    },
  ];

  // Testimonios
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
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-32 pb-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-purple-200 text-sm font-semibold">
                ✨ Plataforma médica de nueva generación
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Tu salud en las
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-gradient">
                mejores manos digitales
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Conectamos pacientes con los mejores profesionales de la salud.
              Agenda, gestiona y controla tu bienestar desde un solo lugar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/agendar_cita"
                    className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl text-lg shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                  >
                    <span className="relative z-10">Agendar Nueva Cita</span>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                  </Link>
                  <Link
                    to="/mis-citas"
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold rounded-2xl text-lg hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Ver Mis Citas
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl text-lg shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                  >
                    <span className="relative z-10">Comenzar Ahora</span>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold rounded-2xl text-lg hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Iniciar Sesión
                  </Link>
                </>
              )}
            </div>

            {/* Trust indicators */}
            <div className="mt-16 flex flex-wrap justify-center gap-8 text-slate-300">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">Seguro y confiable</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">Sin costos ocultos</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">Soporte 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
                </div>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
              Todo lo que necesitas
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Una plataforma completa diseñada para todas tus necesidades de salud
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-slate-50 rounded-3xl p-8 hover:bg-white border-2 border-transparent hover:border-slate-200 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Gradient overlay */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${service.gradient} rounded-t-3xl`}></div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-slate-700">
                      <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center mr-3 flex-shrink-0`}>
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Proceso Simple</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
              ¿Cómo funciona?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              En solo 3 sencillos pasos tendrás tu cita médica agendada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Regístrate",
                desc: "Crea tu cuenta en menos de 2 minutos con tu información básica",
                gradient: "from-violet-500 to-purple-600",
              },
              {
                step: "02",
                title: "Agenda tu cita",
                desc: "Selecciona doctor, especialidad, fecha y hora que mejor te convenga",
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                step: "03",
                title: "Recibe atención",
                desc: "Asiste a tu cita y recibe atención médica de calidad profesional",
                gradient: "from-pink-500 to-rose-600",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100">
                  {/* Step number */}
                  <div className={`absolute -top-6 -left-6 w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-xl font-bold shadow-xl transform rotate-3`}>
                    {item.step}
                  </div>

                  <div className="mt-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Connector line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-slate-300 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Testimonios</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              Lo que dicen nuestros usuarios
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Miles de pacientes y doctores confían en MedTime cada día
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6 text-6xl text-purple-500/20 font-serif">"</div>

                {/* Stars */}
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? "text-yellow-400" : "text-slate-600"
                        }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-slate-300 mb-6 leading-relaxed relative z-10">
                  "{testimonial.comment}"
                </p>

                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl transform rotate-1"></div>

            <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                ¿Listo para cuidar de tu salud?
              </h2>
              <p className="text-purple-100 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                Únete a miles de personas que ya confían en MedTime para su bienestar y salud
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/agendar_cita"
                      className="px-8 py-4 bg-white text-purple-600 hover:bg-slate-50 font-bold rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                    >
                      Agendar Cita Ahora
                    </Link>
                    <Link
                      to="/perfil"
                      className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/20 font-bold rounded-2xl text-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                      Ver Mi Perfil
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/signup"
                      className="px-8 py-4 bg-white text-purple-600 hover:bg-slate-50 font-bold rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                    >
                      Crear Cuenta Gratis
                    </Link>
                    <Link
                      to="/login"
                      className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/20 font-bold rounded-2xl text-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                      Iniciar Sesión
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-6 text-purple-100 text-sm">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Sin costos ocultos
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Cancelación gratuita
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Soporte 24/7
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold">MedTime</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Tu salud, nuestra prioridad. Conectando pacientes con los mejores profesionales de la salud.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Enlaces rápidos</h4>
              <ul className="space-y-3">
                {[
                  { to: "/", label: "Inicio" },
                  { to: "/agendar_cita", label: "Agendar cita" },
                  { to: "/mis-citas", label: "Mis citas" },
                  { to: "/perfil", label: "Mi perfil" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.to}
                      className="text-slate-400 hover:text-purple-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-purple-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Servicios</h4>
              <ul className="space-y-3 text-slate-400">
                <li>Consulta general</li>
                <li>Especialidades</li>
                <li>Emergencias</li>
                <li>Chequeos anuales</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start text-slate-400">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  (55) 1234-5678
                </li>
                <li className="flex items-start text-slate-400">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  contacto@medtime.com
                </li>
                <li className="flex items-start text-slate-400">
                  <svg className="w-5 h-5 mr-3 mt-0.5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Ciudad de México
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} MedTime. Todos los derechos reservados.
              </p>
              <div className="flex gap-4">
                {["Privacidad", "Términos", "Cookies"].map((item, idx) => (
                  <a key={idx} href="#" className="text-slate-400 hover:text-purple-400 text-sm transition-colors duration-300">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
