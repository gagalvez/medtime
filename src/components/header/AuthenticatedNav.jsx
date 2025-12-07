// src/components/header/AuthenticatedNav.jsx
// Aplicando SRP - Navegación para usuarios autenticados

import React from 'react';
import NavLink from './NavLink';
import UserInfo from './UserInfo';

const AuthenticatedNav = ({ user, onLogout, onMenuClose }) => {
  return (
    <>
      <NavLink to="/mis-citas" icon="📅" onClick={onMenuClose}>
        Mis Citas
      </NavLink>

      <NavLink to="/perfil" icon="👤" onClick={onMenuClose}>
        Perfil
      </NavLink>

      {user?.role === "admin" && (
        <NavLink to="/admin" icon="⚙️" onClick={onMenuClose}>
          Admin
        </NavLink>
      )}

      <UserInfo user={user} />

      {/* Cerrar sesión */}
      <li>
        <form onSubmit={onLogout} className="m-0">
          <button
            type="submit"
            className="text-white font-medium cursor-pointer no-underline flex items-center justify-center gap-3 py-3 w-full md:py-0 md:w-auto relative group"
            onClick={onMenuClose}
          >
            <span className="md:hidden">🚪</span>
            <span>Cerrar sesión</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full md:left-1/2 md:-translate-x-1/2"></span>
          </button>
        </form>
      </li>
    </>
  );
};

export default AuthenticatedNav;
