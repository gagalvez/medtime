// src/pages/AppointmentsListPage.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { appointmentService } from "../services/appointmentService";
import { Link } from "react-router-dom";

export default function AppointmentsListPage() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Cargar citas al montar el componente
  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = () => {
    if (!user) return;

    setLoading(true);
    const userAppointments = appointmentService.getUserAppointments(user.id);
    const userStats = appointmentService.getStats(user.id);

    setAppointments(userAppointments);
    setFilteredAppointments(userAppointments);
    setStats(userStats);
    setLoading(false);
  };

  // Filtrar citas
  useEffect(() => {
    if (!user) return;

    let filtered = appointments;

    // Filtrar por estado
    if (activeFilter !== "all") {
      filtered = appointmentService.filterByStatus(user.id, activeFilter);
    }

    // Filtrar por búsqueda
    if (searchTerm.trim()) {
      filtered = appointmentService.searchAppointments(user.id, searchTerm);
    }

    setFilteredAppointments(filtered);
  }, [activeFilter, searchTerm, appointments, user]);

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await appointmentService.updateAppointment(appointmentId, {
        status: newStatus,
      });
      loadAppointments(); // Recargar citas

      // Mostrar mensaje de éxito
      alert(
        `Cita ${
          newStatus === "cancelled" ? "cancelada" : "confirmada"
        } exitosamente`
      );
    } catch (error) {
      alert("Error al actualizar la cita: " + error.message);
    }
  };

  const handleDelete = async (appointmentId) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar esta cita?")) {
      return;
    }

    try {
      await appointmentService.deleteAppointment(appointmentId);
      loadAppointments(); // Recargar citas
      alert("Cita eliminada exitosamente");
    } catch (error) {
      alert("Error al eliminar la cita: " + error.message);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { text: "Pendiente", color: "bg-yellow-100 text-yellow-800" },
      confirmed: { text: "Confirmada", color: "bg-green-100 text-green-800" },
      cancelled: { text: "Cancelada", color: "bg-red-100 text-red-800" },
      completed: { text: "Completada", color: "bg-blue-100 text-blue-800" },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded-full ${config.color}`}
      >
        {config.text}
      </span>
    );
  };

  const formatDateTime = (date, time) => {
    if (!date) return "No programada";
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return time ? `${formattedDate} a las ${time}` : formattedDate;
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            Debes iniciar sesión para ver tus citas
          </h1>
          <Link to="/login" className="text-teal-600 hover:text-teal-700">
            Iniciar Sesión
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Encabezado */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Mis Citas Médicas
          </h1>
          <p className="text-gray-600">
            Gestiona y revisa todas tus citas programadas
          </p>
        </div>

        {/* Estadísticas */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-gray-800">
                {stats.total}
              </div>
              <div className="text-gray-600 text-sm">Total</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pending}
              </div>
              <div className="text-yellow-700 text-sm">Pendientes</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-green-600">
                {stats.confirmed}
              </div>
              <div className="text-green-700 text-sm">Confirmadas</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-blue-600">
                {stats.completed}
              </div>
              <div className="text-blue-700 text-sm">Completadas</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg shadow">
              <div className="text-2xl font-bold text-red-600">
                {stats.cancelled}
              </div>
              <div className="text-red-700 text-sm">Canceladas</div>
            </div>
          </div>
        )}

        {/* Filtros y búsqueda */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Filtros por estado */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeFilter === "all"
                    ? "bg-teal-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setActiveFilter("pending")}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeFilter === "pending"
                    ? "bg-yellow-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Pendientes
              </button>
              <button
                onClick={() => setActiveFilter("confirmed")}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeFilter === "confirmed"
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Confirmadas
              </button>
              <button
                onClick={() => setActiveFilter("completed")}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeFilter === "completed"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Completadas
              </button>
              <button
                onClick={() => setActiveFilter("cancelled")}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeFilter === "cancelled"
                    ? "bg-red-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Canceladas
              </button>
            </div>

            {/* Búsqueda */}
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar por doctor, especialidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <svg
                className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Botón para nueva cita */}
        <div className="mb-6">
          <Link
            to="/agendar_cita"
            className="inline-flex items-center bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
          >
            <svg
              className="w-5 h-5 mr-2"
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
            Agendar Nueva Cita
          </Link>
        </div>

        {/* Lista de citas */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
            <p className="mt-4 text-gray-600">Cargando citas...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {activeFilter === "all" && !searchTerm
                ? "No tienes citas programadas"
                : "No se encontraron citas"}
            </h3>
            <p className="text-gray-500 mb-6">
              {activeFilter === "all" && !searchTerm
                ? "Comienza agendando tu primera cita médica"
                : "Intenta con otros filtros o términos de búsqueda"}
            </p>
            <Link
              to="/agendar_cita"
              className="inline-block bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-6 rounded-lg transition duration-300"
            >
              Agendar Mi Primera Cita
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-300"
              >
                {/* Encabezado de la cita */}
                <div className="p-4 border-b">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {appointment.reason}
                      </h3>
                      <div className="mt-1">
                        {getStatusBadge(appointment.status)}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        ID: {appointment.id}
                      </p>
                      <p className="text-xs text-gray-400">
                        Creada:{" "}
                        {new Date(appointment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detalles de la cita */}
                <div className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-400 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      <div>
                        <p className="text-sm text-gray-600">Paciente</p>
                        <p className="font-medium">{appointment.patientName}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-400 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      <div>
                        <p className="text-sm text-gray-600">Doctor</p>
                        <p className="font-medium">{appointment.doctorName}</p>
                        {appointment.specialty && (
                          <p className="text-xs text-gray-500">
                            {appointment.specialty}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center">
                      <svg
                        className="w-5 h-5 text-gray-400 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <div>
                        <p className="text-sm text-gray-600">Fecha y hora</p>
                        <p className="font-medium">
                          {formatDateTime(appointment.date, appointment.time)}
                        </p>
                      </div>
                    </div>

                    {appointment.notes && (
                      <div className="pt-2 border-t">
                        <p className="text-sm text-gray-600 mb-1">
                          Notas adicionales:
                        </p>
                        <p className="text-sm text-gray-700">
                          {appointment.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Acciones */}
                <div className="p-4 border-t bg-gray-50 rounded-b-lg">
                  <div className="flex justify-between">
                    {appointment.status === "pending" && (
                      <>
                        <button
                          onClick={() =>
                            handleStatusChange(appointment.id, "confirmed")
                          }
                          className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded transition duration-300"
                        >
                          Confirmar
                        </button>
                        <button
                          onClick={() =>
                            handleStatusChange(appointment.id, "cancelled")
                          }
                          className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition duration-300"
                        >
                          Cancelar
                        </button>
                      </>
                    )}

                    {appointment.status === "confirmed" && (
                      <button
                        onClick={() =>
                          handleStatusChange(appointment.id, "completed")
                        }
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded transition duration-300"
                      >
                        Marcar como Completada
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(appointment.id)}
                      className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white text-sm rounded transition duration-300"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contador de resultados */}
        {!loading && filteredAppointments.length > 0 && (
          <div className="mt-6 text-center text-gray-500 text-sm">
            Mostrando {filteredAppointments.length} de {appointments.length}{" "}
            citas
          </div>
        )}
      </div>
    </div>
  );
}
