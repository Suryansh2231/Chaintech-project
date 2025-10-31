import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : [];
  });

  const [formData, setFormData] = useState(() => {
    const stored = localStorage.getItem("formData");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (user) => {
    setFormData(user);
    localStorage.setItem("formData", JSON.stringify(user));
  };

  const logout = () => {
    localStorage.removeItem("formData");
    setFormData(null);
  };

  const handleUsers = (newUser) => {
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <AuthContext.Provider
      value={{ users, formData, handleUsers, login, logout, setFormData }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
