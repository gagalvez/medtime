// src/context/AuthContext.jsx - versión mínima
import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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

    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString(),
      role: "patient",
    };

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("medtime_users", JSON.stringify(updatedUsers));

    return login(newUser);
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
