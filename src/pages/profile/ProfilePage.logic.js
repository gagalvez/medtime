/**
 * Lógica de negocio para ProfilePage
 * Maneja logout y validaciones de autenticación
 */

export const useProfilePageLogic = (logout, navigate) => {
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return {
    handleLogout,
  };
};
