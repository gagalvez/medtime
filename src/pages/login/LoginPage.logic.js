/**
 * Lógica de negocio para LoginPage
 * Contiene validaciones y manejo de autenticación
 */

// Función de hash simple (debe coincidir con AuthContext)
export const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
};

export const useLoginPageLogic = (login, navigate) => {
  const handleSubmit = async (e, email, password, setError, setIsLoading) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (!email || !password) {
        throw new Error("Por favor ingresa email y contraseña");
      }

      const allUsers = JSON.parse(
        localStorage.getItem("medtime_users") || "[]"
      );
      const user = allUsers.find((u) => u.email === email);

      if (!user) {
        throw new Error("Usuario no encontrado. Por favor regístrate primero.");
      }

      // Validar contraseña hasheada
      const hashedPassword = simpleHash(password);
      if (user.password !== hashedPassword) {
        throw new Error("Contraseña incorrecta");
      }

      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        birthDate: user.birthDate || "",
        role: user.role || "patient",
      };

      login(userData);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoUser = (setEmail, setPassword, email, password) => {
    setEmail(email);
    setPassword(password);
  };

  return {
    handleSubmit,
    fillDemoUser,
  };
};
