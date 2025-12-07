/**
 * Lógica de negocio para SignupPage
 * Contiene validaciones de formulario y registro
 */

export const validateSignupForm = (formData) => {
  const newErrors = {};

  if (!formData.name.trim()) {
    newErrors.name = "El nombre es obligatorio";
  }

  if (!formData.email.trim()) {
    newErrors.email = "El correo es obligatorio";
  } else if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
    newErrors.email = "Correo electrónico inválido";
  }

  if (!formData.password) {
    newErrors.password = "La contraseña es obligatoria";
  } else if (formData.password.length < 6) {
    newErrors.password = "La contraseña debe tener al menos 6 caracteres";
  }

  if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = "Las contraseñas no coinciden";
  }

  if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
    newErrors.phone = "Teléfono inválido (debe tener 10 dígitos)";
  }

  if (formData.birthDate) {
    const birthDate = new Date(formData.birthDate);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();

    if (age < 18) {
      newErrors.birthDate = "Debes ser mayor de 18 años";
    }
  }

  return newErrors;
};

export const useSignupPageLogic = (signup, navigate) => {
  const handleSubmit = async (
    e,
    formData,
    setErrors,
    setSignupError,
    setIsSubmitting
  ) => {
    e.preventDefault();
    setSignupError("");

    const validationErrors = validateSignupForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // eslint-disable-next-line no-unused-vars
      const { confirmPassword, ...userData } = formData;

      await signup(userData);
      navigate("/", {
        replace: true,
        state: { message: "¡Registro exitoso! Bienvenido a MedTime" },
      });
    } catch (error) {
      setSignupError(
        error.message || "Error al registrar. Por favor intenta de nuevo."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    handleSubmit,
  };
};
