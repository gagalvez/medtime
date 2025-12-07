import { useState } from "react";
import { appointmentService } from "../services/appointmentService";

export default function useAppointmentForm() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    specialty: "",
    reason: "",
    date: "",
    time: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = (data) => {
    const newErrors = {};
    if (!data.patientName.trim()) newErrors.patientName = "Nombre del paciente es obligatorio";
    if (!data.doctorName.trim()) newErrors.doctorName = "Nombre del doctor es obligatorio";
    if (!data.reason.trim()) newErrors.reason = "Motivo de la consulta es obligatorio";
    
    // Validar fecha comparando solo la parte de la fecha (sin hora)
    if (data.date) {
      const selectedDate = new Date(data.date + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.date = "La fecha no puede ser en el pasado";
      }
    }
    
    return newErrors;
  };

  const handleSubmit = async (e, { user, onAuthRequired, navigate, redirectAfterMs = 2000 } = {}) => {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    if (!user) {
      if (typeof onAuthRequired === "function") onAuthRequired();
      else if (navigate) navigate("/login");
      return { success: false, auth: false };
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return { success: false, errors: validationErrors };
    }

    setIsSubmitting(true);
    try {
      const newAppointment = await appointmentService.createAppointment({ ...formData, userId: user.id, userEmail: user.email });
      setFormData({ patientName: "", doctorName: "", specialty: "", reason: "", date: "", time: "", notes: "" });
      setSuccessMessage(`¡Cita agendada exitosamente! ID: ${newAppointment.id}`);
      if (navigate) setTimeout(() => navigate("/mis-citas"), redirectAfterMs);
      return { success: true, appointment: newAppointment };
    } catch (error) {
      return { success: false, error };
    } finally {
      setIsSubmitting(false);
    }
  };

  return { formData, setFormData, errors, isSubmitting, successMessage, handleChange, handleSubmit, validateForm };
}
