import BaseStorageService from './BaseStorageService';

const storage = new BaseStorageService('medtime_appointments');

export const appointmentService = {
  getUserAppointments: (userId) => {
    return storage.filter((appointment) => appointment.userId === userId);
  },

  getAllAppointments: () => {
    return storage.getAll();
  },

  createAppointment: (appointmentData) => {
    const newAppointment = {
      ...appointmentData,
      status: "pending",
    };

    return storage.create(newAppointment);
  },

  updateAppointment: (id, updates) => {
    try {
      return storage.update(id, updates);
    } catch {
      throw new Error("Cita no encontrada");
    }
  },

  deleteAppointment: (id) => {
    return storage.delete(id);
  },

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

  filterByStatus: (userId, status) => {
    const userAppointments = appointmentService.getUserAppointments(userId);
    return userAppointments.filter(
      (appointment) => appointment.status === status
    );
  },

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
