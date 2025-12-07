/**
 * Lógica de negocio para AppointmentPage
 * Contiene validaciones, handlers y efectos
 */

export const useAppointmentPageLogic = (
  user,
  navigate,
  formData,
  setFormData,
  handleSubmit
) => {
  // Manejar datos del chat AI
  const handleAppointmentFromChat = (data, setIsConfirmed, setChatAppointmentData) => {
    setChatAppointmentData(data);
    
    // Si viene con confirmed: true, guardar automáticamente
    if (data.confirmed) {
      setIsConfirmed(true);
    }
    
    setFormData((prev) => ({
      ...prev,
      patientName: user?.name || prev.patientName,
      specialty: data.specialty || prev.specialty,
      doctorName: data.doctorName || prev.doctorName,
      date: data.date || prev.date,
      time: data.time || prev.time,
      reason: data.reason || 'Consulta médica',
    }));
  };

  // Auto-guardar cuando el chat complete los 4 datos básicos
  const setupAutoSave = (chatAppointmentData, isConfirmed) => {
    if (chatAppointmentData && 
        isConfirmed &&
        chatAppointmentData.specialty && 
        chatAppointmentData.doctorName && 
        chatAppointmentData.date && 
        chatAppointmentData.time) {
      
      // Pequeño delay para que el usuario vea el resumen en el chat
      const timer = setTimeout(() => {
        handleSubmit(null, { user, navigate, redirectAfterMs: 2500 });
      }, 1000);

      return () => clearTimeout(timer);
    }
  };

  // Validar fecha mínima (hoy)
  const getMinDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  return {
    handleAppointmentFromChat,
    setupAutoSave,
    getMinDate,
  };
};
