// src/services/appointmentService.js
export const appointmentService = {
  // Obtener todas las citas del usuario actual
  getUserAppointments: (userId) => {
    const allAppointments = JSON.parse(
      localStorage.getItem("medtime_appointments") || "[]"
    );
    return allAppointments.filter(
      (appointment) => appointment.userId === userId
    );
  },

  // Obtener todas las citas (para admin)
  getAllAppointments: () => {
    return JSON.parse(localStorage.getItem("medtime_appointments") || "[]");
  },

  // Crear nueva cita
  createAppointment: (appointmentData) => {
    const appointments = JSON.parse(
      localStorage.getItem("medtime_appointments") || "[]"
    );

    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
      createdAt: new Date().toISOString(),
      status: "pending", // pending, confirmed, cancelled, completed
    };

    appointments.push(newAppointment);
    localStorage.setItem("medtime_appointments", JSON.stringify(appointments));

    return newAppointment;
  },

  // Actualizar cita
  updateAppointment: (id, updates) => {
    const appointments = JSON.parse(
      localStorage.getItem("medtime_appointments") || "[]"
    );
    const index = appointments.findIndex((app) => app.id === id);

    if (index === -1) {
      throw new Error("Cita no encontrada");
    }

    appointments[index] = { ...appointments[index], ...updates };
    localStorage.setItem("medtime_appointments", JSON.stringify(appointments));

    return appointments[index];
  },

  // Eliminar cita
  deleteAppointment: (id) => {
    const appointments = JSON.parse(
      localStorage.getItem("medtime_appointments") || "[]"
    );
    const filtered = appointments.filter((app) => app.id !== id);
    localStorage.setItem("medtime_appointments", JSON.stringify(filtered));

    return true;
  },

  // Obtener estadísticas
  getStats: (userId) => {
    const userAppointments = appointmentService.getUserAppointments(userId);

    return {
      total: userAppointments.length,
      pending: userAppointments.filter((a) => a.status === "pending").length,
      confirmed: userAppointments.filter((a) => a.status === "confirmed")
        .length,
      cancelled: userAppointments.filter((a) => a.status === "cancelled")
        .length,
      completed: userAppointments.filter((a) => a.status === "completed")
        .length,
    };
  },

  // Filtrar citas por estado
  filterByStatus: (userId, status) => {
    const userAppointments = appointmentService.getUserAppointments(userId);
    return userAppointments.filter(
      (appointment) => appointment.status === status
    );
  },

  // Buscar citas
  searchAppointments: (userId, searchTerm) => {
    const userAppointments = appointmentService.getUserAppointments(userId);
    const term = searchTerm.toLowerCase();

    return userAppointments.filter(
      (appointment) =>
        appointment.doctorName.toLowerCase().includes(term) ||
        appointment.specialty.toLowerCase().includes(term) ||
        appointment.reason.toLowerCase().includes(term) ||
        appointment.date.toLowerCase().includes(term)
    );
  },
};
