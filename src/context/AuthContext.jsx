import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

// Función simple de hash (para demo - en producción usar bcrypt)
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inicializar usuarios demo si no existen
    const initDemoUsers = () => {
      const existingUsers = JSON.parse(
        localStorage.getItem("medtime_users") || "[]"
      );

      const demoUsers = [
        {
          id: 1000,
          name: "Paciente Demo",
          email: "paciente@medtime.com",
          password: simpleHash("123456"),
          phone: "5551234567",
          role: "patient",
          createdAt: new Date().toISOString(),
        },
        {
          id: 1001,
          name: "Dr. Demo",
          email: "doctor@medtime.com",
          password: simpleHash("123456"),
          phone: "5557654321",
          role: "doctor",
          createdAt: new Date().toISOString(),
        },
      ];

      // Agregar usuarios demo si no existen
      let updated = false;
      demoUsers.forEach((demoUser) => {
        if (!existingUsers.some((u) => u.email === demoUser.email)) {
          existingUsers.push(demoUser);
          updated = true;
        }
      });

      if (updated) {
        localStorage.setItem("medtime_users", JSON.stringify(existingUsers));
      }
    };

    initDemoUsers();

    const storedUser = localStorage.getItem("medtime_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    const userWithToken = {
      ...userData,
      token: `fake-jwt-token-${Date.now()}`,
      isAuthenticated: true,
      lastLogin: new Date().toISOString(),
    };

    setUser(userWithToken);
    localStorage.setItem("medtime_user", JSON.stringify(userWithToken));

    return userWithToken;
  };

  const signup = (userData) => {
    const existingUsers = JSON.parse(
      localStorage.getItem("medtime_users") || "[]"
    );

    if (existingUsers.some((u) => u.email === userData.email)) {
      throw new Error("El correo ya está registrado");
    }

    // Hash de la contraseña antes de guardar
    const hashedPassword = simpleHash(userData.password);

    const newUser = {
      id: Date.now() + Math.floor(Math.random() * 1000), // ID único
      ...userData,
      password: hashedPassword, // Guardar contraseña hasheada
      createdAt: new Date().toISOString(),
      role: "patient",
    };

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("medtime_users", JSON.stringify(updatedUsers));

    // No incluir password en el login
    // eslint-disable-next-line no-unused-vars
    const { password, ...userWithoutPassword } = newUser;
    return login(userWithoutPassword);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("medtime_user");
  };

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem("medtime_user", JSON.stringify(updatedUser));

    const allUsers = JSON.parse(localStorage.getItem("medtime_users") || "[]");
    const updatedUsers = allUsers.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    localStorage.setItem("medtime_users", JSON.stringify(updatedUsers));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};
