// src/components/Header.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/");
    setMenuActive(false);
  };

  // Función para cerrar menú móvil al hacer clic en enlace
  const closeMobileMenu = () => {
    if (window.innerWidth <= 768) {
      setMenuActive(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-teal-600 flex items-center justify-between px-5 py-3 z-50 md:px-10 shadow-lg">
      {/* Logo y nombre */}
      <div className="nav-left">
        <Link
          to="/"
          className="flex items-center gap-4 no-underline hover:opacity-90 transition-opacity"
          onClick={() => setMenuActive(false)}
        >
          <img
            src="/img/icon.png"
            alt="MedTime icon"
            className="w-12 h-auto cursor-pointer drop-shadow-sm"
          />
          <span className="text-white text-xl font-bold tracking-tight">
            MedTime
          </span>
        </Link>
      </div>

      {/* Hamburguesa para mobile */}
      <div className="block cursor-pointer md:hidden" onClick={toggleMenu}>
        <span
          className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
            menuActive ? "rotate-45 translate-y-2.5" : ""
          }`}
        ></span>
        <span
          className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
            menuActive ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block w-8 h-1 bg-white my-1.5 transition-all duration-300 ${
            menuActive ? "-rotate-45 -translate-y-2.5" : ""
          }`}
        ></span>
      </div>

      {/* Enlaces de navegación */}
      <ul
        className={`${
          menuActive ? "flex" : "hidden"
        } absolute top-16 right-0 bg-teal-600 w-full flex-col p-5 z-40 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-6 md:w-auto md:p-0 md:bg-transparent md:shadow-none`}
      >
        <li>
          <Link
            to="/"
            className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
            onClick={closeMobileMenu}
          >
            <span className="md:hidden">🏠</span>
            <span>Home</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
          </Link>
        </li>

        {isAuthenticated ? (
          <>
            {/* Mis Citas - NUEVO ENLACE */}
            <li>
              <Link
                to="/mis-citas"
                className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
                onClick={closeMobileMenu}
              >
                <span className="md:hidden">📅</span>
                <span>Mis Citas</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
              </Link>
            </li>

            {/* Perfil */}
            <li>
              <Link
                to="/perfil"
                className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
                onClick={closeMobileMenu}
              >
                <span className="md:hidden">👤</span>
                <span>Perfil</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
              </Link>
            </li>

            {/* Panel Admin (solo si es admin) */}
            {user?.role === "admin" && (
              <li>
                <Link
                  to="/admin"
                  className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
                  onClick={closeMobileMenu}
                >
                  <span className="md:hidden">⚙️</span>
                  <span>Admin</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
                </Link>
              </li>
            )}

            {/* Información del usuario (solo desktop) */}
            <li className="hidden md:block">
              <div className="text-white flex items-center gap-2 bg-teal-700 px-4 py-2 rounded-lg">
                <div className="w-8 h-8 bg-teal-800 rounded-full flex items-center justify-center font-bold">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <div className="max-w-[150px]">
                  <p className="font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-teal-200 truncate">
                    {user?.role || "Paciente"}
                  </p>
                </div>
              </div>
            </li>

            {/* Cerrar sesión */}
            <li>
              <form onSubmit={handleLogout} className="m-0">
                <button
                  type="submit"
                  className="text-white font-medium cursor-pointer no-underline flex items-center justify-center gap-3 py-3 w-full md:py-0 md:w-auto relative group"
                  onClick={closeMobileMenu}
                >
                  <span className="md:hidden">🚪</span>
                  <span>Cerrar sesión</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
                </button>
              </form>
            </li>
          </>
        ) : (
          <>
            {/* Login */}
            <li>
              <Link
                to="/login"
                className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
                onClick={closeMobileMenu}
              >
                <span className="md:hidden">🔑</span>
                <span>Inicia sesión</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
              </Link>
            </li>

            {/* Registro */}
            <li>
              <Link
                to="/signup"
                className="text-white font-medium flex items-center justify-center gap-3 py-3 md:py-0 relative group"
                onClick={closeMobileMenu}
              >
                <span className="md:hidden">📝</span>
                <span>Regístrate</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
              </Link>
            </li>
          </>
        )}

        {/* Botón principal - Agendar Cita */}
        <li className="mt-4 md:mt-0">
          <Link
            to="/agendar_cita"
            className="bg-cyan-600 hover:bg-white text-white hover:text-cyan-600 font-semibold px-5 py-3 rounded-xl border-2 border-transparent hover:border-cyan-600 no-underline inline-flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg w-full md:w-auto"
            onClick={closeMobileMenu}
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
      </ul>

      {/* Overlay para cerrar menú móvil */}
      {menuActive && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMenuActive(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;
