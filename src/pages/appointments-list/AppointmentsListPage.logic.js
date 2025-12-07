/**
 * Lógica de negocio para AppointmentsListPage
 * Maneja filtros, búsqueda y operaciones CRUD de citas
 */

export const getStatusBadge = (status) => {
  const statusConfig = {
    pending: { text: "Pendiente", color: "bg-yellow-100 text-yellow-800" },
    confirmed: { text: "Confirmada", color: "bg-green-100 text-green-800" },
    cancelled: { text: "Cancelada", color: "bg-red-100 text-red-800" },
    completed: { text: "Completada", color: "bg-blue-100 text-blue-800" },
  };

  return statusConfig[status] || statusConfig.pending;
};

export const formatDateTime = (date, time) => {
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

export const useAppointmentsListLogic = (appointmentService, user, loadAppointments) => {
  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await appointmentService.updateAppointment(appointmentId, {
        status: newStatus,
      });
      loadAppointments();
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
      loadAppointments();
      alert("Cita eliminada exitosamente");
    } catch (error) {
      alert("Error al eliminar la cita: " + error.message);
    }
  };

  return {
    handleStatusChange,
    handleDelete,
  };
};
