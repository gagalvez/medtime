// Servicio de gestión de doctores y su disponibilidad

// Base de datos mock de doctores
const DOCTORS_DB = [
  // Medicina General
  { id: 1, name: 'Dr. Carlos Mendoza', specialty: 'Medicina General', rating: 4.8, experience: '15 años' },
  { id: 2, name: 'Dra. Ana Martínez', specialty: 'Medicina General', rating: 4.9, experience: '12 años' },
  
  // Cardiología
  { id: 3, name: 'Dr. Roberto Sánchez', specialty: 'Cardiología', rating: 4.9, experience: '20 años' },
  { id: 4, name: 'Dra. María González', specialty: 'Cardiología', rating: 4.7, experience: '18 años' },
  
  // Dermatología
  { id: 5, name: 'Dra. Laura Pérez', specialty: 'Dermatología', rating: 4.8, experience: '10 años' },
  { id: 6, name: 'Dr. Miguel Torres', specialty: 'Dermatología', rating: 4.6, experience: '14 años' },
  
  // Pediatría
  { id: 7, name: 'Dra. Carmen Ruiz', specialty: 'Pediatría', rating: 5.0, experience: '22 años' },
  { id: 8, name: 'Dr. Jorge Ramírez', specialty: 'Pediatría', rating: 4.8, experience: '16 años' },
  
  // Ginecología
  { id: 9, name: 'Dra. Patricia Flores', specialty: 'Ginecología', rating: 4.9, experience: '19 años' },
  { id: 10, name: 'Dra. Isabel Vargas', specialty: 'Ginecología', rating: 4.7, experience: '13 años' },
  
  // Oftalmología
  { id: 11, name: 'Dr. Fernando López', specialty: 'Oftalmología', rating: 4.8, experience: '17 años' },
  { id: 12, name: 'Dra. Sofía Morales', specialty: 'Oftalmología', rating: 4.9, experience: '11 años' },
  
  // Traumatología
  { id: 13, name: 'Dr. Ricardo Castro', specialty: 'Traumatología', rating: 4.7, experience: '21 años' },
  { id: 14, name: 'Dr. Pablo Herrera', specialty: 'Traumatología', rating: 4.8, experience: '15 años' },
  
  // Neurología
  { id: 15, name: 'Dra. Gabriela Ortiz', specialty: 'Neurología', rating: 4.9, experience: '18 años' },
  { id: 16, name: 'Dr. Andrés Silva', specialty: 'Neurología', rating: 4.6, experience: '14 años' },
  
  // Psiquiatría
  { id: 17, name: 'Dra. Elena Rojas', specialty: 'Psiquiatría', rating: 5.0, experience: '20 años' },
  { id: 18, name: 'Dr. Luis Navarro', specialty: 'Psiquiatría', rating: 4.7, experience: '12 años' },
  
  // Endocrinología
  { id: 19, name: 'Dr. Héctor Jiménez', specialty: 'Endocrinología', rating: 4.8, experience: '16 años' },
  { id: 20, name: 'Dra. Valeria Cruz', specialty: 'Endocrinología', rating: 4.9, experience: '13 años' }
];

// Horarios base por doctor (algunos doctores tienen días específicos)
const DOCTOR_SCHEDULES = {
  // Lunes a Viernes: 8:00 - 18:00
  weekday: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', 
            '12:00', '12:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
  // Sábados: 9:00 - 14:00
  saturday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30']
};

// Configuración de disponibilidad por doctor (días que trabajan)
const DOCTOR_AVAILABILITY = {
  1: [1, 2, 3, 4, 5], // Lunes a Viernes
  2: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
  3: [2, 3, 4, 5], // Martes a Viernes
  4: [1, 2, 3, 4, 5], // Lunes a Viernes
  5: [1, 3, 5], // Lunes, Miércoles, Viernes
  6: [2, 4, 6], // Martes, Jueves, Sábado
  7: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
  8: [1, 2, 3, 4, 5], // Lunes a Viernes
  9: [1, 2, 3, 4, 5], // Lunes a Viernes
  10: [2, 3, 4, 5, 6], // Martes a Sábado
  11: [1, 3, 5], // Lunes, Miércoles, Viernes
  12: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
  13: [1, 2, 3, 4, 5], // Lunes a Viernes
  14: [2, 4, 6], // Martes, Jueves, Sábado
  15: [1, 2, 3, 4], // Lunes a Jueves
  16: [2, 3, 4, 5, 6], // Martes a Sábado
  17: [1, 2, 3, 4, 5], // Lunes a Viernes
  18: [1, 3, 5], // Lunes, Miércoles, Viernes
  19: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
  20: [2, 3, 4, 5], // Martes a Viernes
};

// Simular citas ya agendadas (para mostrar horarios ocupados)
const getBookedAppointments = () => {
  // En producción, esto vendría del appointmentService
  // Por ahora retornamos un array vacío para que todos los horarios estén disponibles
  return [];
};

export const doctorService = {
  /**
   * Obtener todos los doctores de una especialidad
   */
  getDoctorsBySpecialty: (specialty) => {
    return DOCTORS_DB.filter(doctor => doctor.specialty === specialty)
      .sort((a, b) => b.rating - a.rating); // Ordenar por rating
  },

  /**
   * Obtener un doctor por ID
   */
  getDoctorById: (doctorId) => {
    return DOCTORS_DB.find(doctor => doctor.id === parseInt(doctorId));
  },

  /**
   * Verificar si un doctor trabaja en una fecha específica
   */
  isDoctorAvailableOnDate: (doctorId, dateString) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
    
    // No trabajamos domingos
    if (dayOfWeek === 0) return false;
    
    const doctorWorkDays = DOCTOR_AVAILABILITY[doctorId] || [1, 2, 3, 4, 5];
    return doctorWorkDays.includes(dayOfWeek);
  },

  /**
   * Obtener fechas disponibles para un doctor (próximos 14 días hábiles)
   */
  getAvailableDatesForDoctor: (doctorId) => {
    const dates = [];
    const today = new Date();
    let daysChecked = 0;
    let currentDate = new Date(today);
    
    while (dates.length < 14 && daysChecked < 30) {
      currentDate.setDate(currentDate.getDate() + 1);
      daysChecked++;
      
      const dateString = currentDate.toISOString().split('T')[0];
      
      if (doctorService.isDoctorAvailableOnDate(doctorId, dateString)) {
        const dayOfWeek = currentDate.getDay();
        const dayName = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][dayOfWeek];
        const displayDate = `${dayName} ${currentDate.getDate()}/${currentDate.getMonth() + 1}`;
        
        dates.push({ 
          date: dateString, 
          display: displayDate,
          dayOfWeek: dayOfWeek
        });
      }
    }
    
    return dates;
  },

  /**
   * Obtener horarios disponibles para un doctor en una fecha específica
   */
  getAvailableTimesForDoctor: (doctorId, dateString) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay();
    
    // Verificar que el doctor trabaje ese día
    if (!doctorService.isDoctorAvailableOnDate(doctorId, dateString)) {
      return [];
    }
    
    // Obtener horarios base según el día
    const baseSchedule = dayOfWeek === 6 
      ? DOCTOR_SCHEDULES.saturday 
      : DOCTOR_SCHEDULES.weekday;
    
    // Obtener citas ya agendadas para este doctor en esta fecha
    const bookedAppointments = getBookedAppointments();
    const bookedTimes = bookedAppointments
      .filter(apt => apt.doctorId === doctorId && apt.date === dateString)
      .map(apt => apt.time);
    
    // Filtrar horarios ocupados
    return baseSchedule
      .filter(time => !bookedTimes.includes(time))
      .map(time => ({
        time: time,
        available: true
      }));
  },

  /**
   * Obtener todas las especialidades únicas
   */
  getAllSpecialties: () => {
    const specialties = [...new Set(DOCTORS_DB.map(doctor => doctor.specialty))];
    return specialties.sort();
  },

  /**
   * Obtener estadísticas de un doctor
   */
  getDoctorStats: (doctorId) => {
    const doctor = doctorService.getDoctorById(doctorId);
    if (!doctor) return null;
    
    return {
      ...doctor,
      availableDays: DOCTOR_AVAILABILITY[doctorId]?.length || 5,
      totalSlots: doctorService.getAvailableDatesForDoctor(doctorId).length
    };
  }
};
