// src/components/header/UserInfo.jsx
// Aplicando SRP - Componente responsable de mostrar info del usuario

import React from 'react';

const UserInfo = ({ user }) => {
  if (!user) return null;

  return (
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
  );
};

export default UserInfo;
