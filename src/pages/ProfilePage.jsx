// src/pages/ProfilePage.jsx - VERSIÓN CORREGIDA
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Si no está autenticado, mostrar mensaje
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-5xl mb-4">🔒</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Acceso Restringido
              </h2>
              <p className="text-gray-600 mb-6">
                Debes iniciar sesión para acceder a tu perfil
              </p>
              <div className="space-y-3">
                <Link
                  to="/login"
                  className="block w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 px-6 rounded-lg transition duration-300"
                >
                  Iniciar Sesión
                </Link>
                <Link
                  to="/signup"
                  className="block w-full bg-white border border-teal-500 text-teal-500 hover:bg-teal-50 font-medium py-3 px-6 rounded-lg transition duration-300"
                >
                  Crear Cuenta
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Si está autenticado, mostrar perfil
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Encabezado del perfil */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 text-2xl font-bold mr-4">
                  {user.name?.charAt(0) || "U"}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    {user.name}
                  </h1>
                  <p className="text-gray-600">{user.email}</p>
                  <div className="flex items-center mt-1">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-800"
                          : user.role === "doctor"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {user.role || "Paciente"}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">
                      Miembro desde{" "}
                      {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => navigate("/agendar_cita")}
                  className="bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
                >
                  Agendar Cita
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-white border border-red-500 text-red-500 hover:bg-red-50 font-medium py-2 px-4 rounded-lg transition duration-300"
                >
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </div>

          {/* Contenido principal del perfil */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Columna izquierda: Información personal */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Información Personal
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 text-sm mb-1">
                      Nombre completo
                    </label>
                    <p className="font-medium">{user.name}</p>
                  </div>
                  <div>
                    <label className="block text-gray-600 text-sm mb-1">
                      Correo electrónico
                    </label>
                    <p className="font-medium">{user.email}</p>
                  </div>
                  {user.phone && (
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Teléfono
                      </label>
                      <p className="font-medium">{user.phone}</p>
                    </div>
                  )}
                  {user.birthDate && (
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Fecha de nacimiento
                      </label>
                      <p className="font-medium">
                        {new Date(user.birthDate).toLocaleDateString()}
                        {(() => {
                          const birthDate = new Date(user.birthDate);
                          const today = new Date();
                          let age =
                            today.getFullYear() - birthDate.getFullYear();
                          const monthDiff =
                            today.getMonth() - birthDate.getMonth();
                          if (
                            monthDiff < 0 ||
                            (monthDiff === 0 &&
                              today.getDate() < birthDate.getDate())
                          ) {
                            age--;
                          }
                          return ` (${age} años)`;
                        })()}
                      </p>
                    </div>
                  )}
                  {user.gender && (
                    <div>
                      <label className="block text-gray-600 text-sm mb-1">
                        Género
                      </label>
                      <p className="font-medium">
                        {user.gender === "male"
                          ? "Masculino"
                          : user.gender === "female"
                          ? "Femenino"
                          : user.gender === "other"
                          ? "Otro"
                          : "No especificado"}
                      </p>
                    </div>
                  )}
                  {user.address && (
                    <div className="md:col-span-2">
                      <label className="block text-gray-600 text-sm mb-1">
                        Dirección
                      </label>
                      <p className="font-medium">{user.address}</p>
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-6 border-t">
                  <button
                    onClick={() => {
                      /* Agregar funcionalidad de edición */
                    }}
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    ✏️ Editar información personal
                  </button>
                </div>
              </div>

              {/* Historial de citas (puedes expandir esto) */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Actividad Reciente
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-3">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Registro exitoso</p>
                      <p className="text-sm text-gray-500">
                        Te registraste en MedTime el{" "}
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-3">
                      👤
                    </div>
                    <div>
                      <p className="font-medium">Último inicio de sesión</p>
                      <p className="text-sm text-gray-500">
                        {user.lastLogin
                          ? new Date(user.lastLogin).toLocaleString()
                          : "Hoy"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha: Configuración y acciones rápidas */}
            <div>
              {/* Configuración de cuenta */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Configuración de Cuenta
                </h2>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                    <span className="mr-3">🔐</span>
                    <div>
                      <p className="font-medium">Cambiar contraseña</p>
                      <p className="text-sm text-gray-500">
                        Actualiza tu contraseña
                      </p>
                    </div>
                  </button>
                  <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                    <span className="mr-3">🔔</span>
                    <div>
                      <p className="font-medium">Notificaciones</p>
                      <p className="text-sm text-gray-500">
                        Configurar alertas
                      </p>
                    </div>
                  </button>
                  <button className="w-full text-left p-3 hover:bg-gray-50 rounded-lg flex items-center">
                    <span className="mr-3">🛡️</span>
                    <div>
                      <p className="font-medium">Privacidad</p>
                      <p className="text-sm text-gray-500">Gestionar datos</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Información de cuenta */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Información de Cuenta
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">ID de usuario</span>
                    <span className="font-mono text-sm">{user.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estado</span>
                    <span className="text-green-600 font-medium">✓ Activo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Verificación</span>
                    <span className="text-amber-600 font-medium">
                      Pendiente
                    </span>
                  </div>

                  {/* Debug info (solo desarrollo) */}
                  {process.env.NODE_ENV === "development" && (
                    <div className="mt-4 pt-4 border-t">
                      <h3 className="font-medium text-gray-700 mb-2">
                        Debug Info
                      </h3>
                      <button
                        onClick={() => {
                          console.log("Usuario completo:", user);
                          console.log("isAuthenticated:", isAuthenticated);
                          console.log(
                            "localStorage medtime_user:",
                            localStorage.getItem("medtime_user")
                          );
                        }}
                        className="w-full text-left p-2 bg-gray-100 hover:bg-gray-200 rounded text-sm"
                      >
                        Mostrar datos en consola
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
