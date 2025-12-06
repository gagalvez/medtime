// src/pages/LoginPage.jsx - VERSIÓN CORREGIDA
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Validación básica
      if (!email || !password) {
        throw new Error("Por favor ingresa email y contraseña");
      }

      // Buscar usuario en localStorage
      const allUsers = JSON.parse(
        localStorage.getItem("medtime_users") || "[]"
      );
      const user = allUsers.find((u) => u.email === email);

      if (!user) {
        throw new Error("Usuario no encontrado. Por favor regístrate primero.");
      }

      // En un sistema real, aquí verificarías la contraseña hasheada
      // Por ahora, aceptamos cualquier contraseña para usuarios existentes
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        birthDate: user.birthDate || "",
        gender: user.gender || "",
        address: user.address || "",
        role: user.role || "patient",
      };

      // Llamar a la función login del AuthContext
      login(userData);

      // Redirigir a la página principal
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
      console.error("Error en login:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Encabezado */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Iniciar Sesión</h1>
            <p className="text-gray-600 mt-2">Accede a tu cuenta de MedTime</p>
          </div>

          {/* Mensaje de error */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-lg p-6 md:p-8"
          >
            <div className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="tu@email.com"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Botón de envío */}
              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 px-6 rounded-lg transition duration-300 ${
                    isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin h-5 w-5 mr-3 text-white"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Iniciando sesión...
                    </span>
                  ) : (
                    "Iniciar Sesión"
                  )}
                </button>
              </div>

              {/* Enlaces adicionales */}
              <div className="text-center space-y-4">
                <p className="text-gray-600">
                  ¿No tienes cuenta?{" "}
                  <Link
                    to="/signup"
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Regístrate aquí
                  </Link>
                </p>
                <p className="text-sm text-gray-500">
                  <Link
                    to="/recuperar-contrasena"
                    className="hover:text-teal-600"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </p>
              </div>

              {/* Demo users (solo para desarrollo) */}
              {process.env.NODE_ENV === "development" && (
                <div className="border-t pt-6">
                  <p className="text-sm text-gray-500 mb-2">
                    Usuarios demo (haz clic para probar):
                  </p>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEmail("paciente@medtime.com");
                        setPassword("123456");
                      }}
                      className="w-full text-left text-sm bg-gray-100 hover:bg-gray-200 p-2 rounded"
                    >
                      paciente@medtime.com
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail("doctor@medtime.com");
                        setPassword("123456");
                      }}
                      className="w-full text-left text-sm bg-gray-100 hover:bg-gray-200 p-2 rounded"
                    >
                      doctor@medtime.com
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
