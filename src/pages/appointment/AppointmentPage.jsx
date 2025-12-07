import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import useAppointmentForm from "../../hooks/useAppointmentForm";
import ChatAssistant from "../../components/ChatAssistant";
import { useAppointmentPageLogic } from "./AppointmentPage.logic";
import styles from "./AppointmentPage.styles";

export default function AppointmentPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showChat, setShowChat] = useState(false);
  const [chatAppointmentData, setChatAppointmentData] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const {
    formData,
    errors,
    isSubmitting,
    successMessage,
    handleChange,
    handleSubmit,
    setFormData,
  } = useAppointmentForm();

  // Lógica de negocio
  const logic = useAppointmentPageLogic(user, navigate, formData, setFormData, handleSubmit);

  // Manejar datos del chat AI
  const handleAppointmentFromChat = (data) => {
    logic.handleAppointmentFromChat(data, setIsConfirmed, setChatAppointmentData);
  };

  // Auto-guardar cuando el chat complete los 4 datos básicos
  useEffect(() => {
    return logic.setupAutoSave(chatAppointmentData, isConfirmed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatAppointmentData, isConfirmed]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario - 2 columnas en pantallas grandes */}
          <div className="lg:col-span-2">
            <div className={styles.contentWrap}>
              {/* Encabezado */}
              <div className={styles.header}>
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className={styles.title}>Agendar Nueva Cita</h1>
                    <p className={styles.lead}>
                      Completa el formulario o usa el asistente AI
                    </p>
                  </div>
                  {/* Botón para toggle chat en móvil */}
                  <button
                    onClick={() => setShowChat(!showChat)}
                    className="lg:hidden px-4 py-2 bg-linear-to-r from-teal-600 to-cyan-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
                  >
                    {showChat ? "📋 Formulario" : "🤖 Asistente AI"}
                  </button>
                </div>
              </div>

              {/* Mensaje de éxito */}
              {successMessage && (
                <div className={styles.successBox}>
                  {successMessage}
                  <p className={styles.successSmall}>
                    Serás redirigido a la lista de citas...
                  </p>
                </div>
              )}

              {/* Mensaje de guardado automático desde chat */}
              {chatAppointmentData && !successMessage && isSubmitting && (
                <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-800 rounded-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="font-semibold">Guardando tu cita médica...</span>
                  </div>
                </div>
              )}

              {/* Formulario */}
              <form
                onSubmit={(e) => handleSubmit(e, { user, navigate })}
                className={`${styles.form} ${
                  showChat ? "hidden lg:block" : ""
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Nombre del paciente */}
                  <div>
                    <label className={styles.label}>
                      Nombre del paciente *
                    </label>
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleChange}
                      maxLength={100}
                      className={`${styles.inputBase} ${
                        errors.patientName
                          ? styles.inputErrorBorder
                          : styles.inputBorder
                      }`}
                      placeholder="Juan Pérez"
                    />
                    {errors.patientName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.patientName}
                      </p>
                    )}
                  </div>

                  {/* Nombre del doctor */}
                  <div>
                    <label className={styles.label}>Nombre del doctor *</label>
                    <input
                      type="text"
                      name="doctorName"
                      value={formData.doctorName}
                      onChange={handleChange}
                      maxLength={100}
                      className={`${styles.inputBase} ${
                        errors.doctorName
                          ? styles.inputErrorBorder
                          : styles.inputBorder
                      }`}
                      placeholder="Dra. María González"
                    />
                    {errors.doctorName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.doctorName}
                      </p>
                    )}
                  </div>

                  {/* Especialidad */}
                  <div>
                    <label className={styles.label}>Especialidad</label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      <option value="">Selecciona una especialidad</option>
                      <option value="Medicina General">Medicina General</option>
                      <option value="Cardiología">Cardiología</option>
                      <option value="Dermatología">Dermatología</option>
                      <option value="Pediatría">Pediatría</option>
                      <option value="Ginecología">Ginecología</option>
                      <option value="Oftalmología">Oftalmología</option>
                      <option value="Odontología">Odontología</option>
                      <option value="Psicología">Psicología</option>
                      <option value="Nutriología">Nutriología</option>
                      <option value="Otra">Otra</option>
                    </select>
                  </div>

                  {/* Fecha */}
                  <div>
                    <label className={styles.label}>Fecha</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={logic.getMinDate()}
                      className={`${styles.inputBase} ${
                        errors.date
                          ? styles.inputErrorBorder
                          : styles.inputBorder
                      }`}
                    />
                    {errors.date && (
                      <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                    )}
                  </div>

                  {/* Hora */}
                  <div>
                    <label className={styles.label}>Hora</label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`${styles.inputBase} ${styles.inputBorder}`}
                    />
                  </div>

                  {/* Motivo de consulta */}
                  <div className="md:col-span-2">
                    <label className={styles.label}>
                      Motivo de la consulta *
                    </label>
                    <textarea
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      rows="3"
                      className={`${styles.textareaBase} ${
                        errors.reason
                          ? styles.inputErrorBorder
                          : styles.inputBorder
                      }`}
                      placeholder="Describe el motivo de tu consulta..."
                    />
                    {errors.reason && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  {/* Notas adicionales */}
                  <div className="md:col-span-2">
                    <label className={styles.label}>Notas adicionales</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="2"
                      className={`${styles.textareaBase} ${styles.inputBorder}`}
                      placeholder="Alergias, medicamentos actuales, observaciones..."
                    />
                  </div>
                </div>

                {/* Información del usuario */}
                {user && (
                  <div className={styles.userInfoBox}>
                    <p className={styles.userInfoText}>
                      <strong>Información del usuario:</strong> Esta cita será
                      asociada a tu cuenta ({user.email})
                    </p>
                  </div>
                )}

                {/* Botones */}
                <div className={styles.buttonsRow}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${styles.primaryButton} ${
                      isSubmitting ? styles.primaryButtonDisabled : ""
                    }`}
                  >
                    {isSubmitting ? (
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
                        Agendando...
                      </span>
                    ) : (
                      "Agendar Cita"
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/mis-citas")}
                    className={styles.secondaryButton}
                  >
                    Ver Mis Citas
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className={styles.ghostButton}
                  >
                    Cancelar
                  </button>
                </div>
              </form>

              {/* Información adicional */}
              <div className={styles.infoGrid}>
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>📅</div>
                  <h3 className={styles.infoTitle}>Confirmación</h3>
                  <p className={styles.infoText}>
                    Recibirás un recordatorio por correo electrónico 24 horas
                    antes de tu cita.
                  </p>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>⏰</div>
                  <h3 className={styles.infoTitle}>Puntualidad</h3>
                  <p className={styles.infoText}>
                    Por favor llega 15 minutos antes de tu cita para completar
                    el registro.
                  </p>
                </div>

                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>📞</div>
                  <h3 className={styles.infoTitle}>Cancelaciones</h3>
                  <p className={styles.infoText}>
                    Si necesitas cancelar, hazlo con al menos 24 horas de
                    anticipación.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Assistant - 1 columna en pantallas grandes */}
          <div
            className={`lg:col-span-1 ${!showChat ? "hidden lg:block" : ""}`}
          >
            <div className="sticky top-24 h-[calc(100vh-8rem)]">
              <ChatAssistant onAppointmentReady={handleAppointmentFromChat} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
