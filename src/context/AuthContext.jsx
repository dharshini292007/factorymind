import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("factorymind_auth") === "true";
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("factorymind_user");
    return saved ? JSON.parse(saved) : { id: "admin", name: "Plant Administrator", role: "Chief Operations Officer", department: "Plant Command Center" };
  });

  const login = (employeeId, password, remember = true) => {
    if (employeeId === "admin" && password === "factory123") {
      const userData = {
        id: "admin",
        name: "Industrial Administrator",
        role: "Chief Operations Officer",
        department: "Plant Command Center",
        loginTime: new Date().toISOString()
      };
      setIsAuthenticated(true);
      setUser(userData);
      if (remember) {
        localStorage.setItem("factorymind_auth", "true");
        localStorage.setItem("factorymind_user", JSON.stringify(userData));
      }
      return { success: true };
    }
    return { success: false, message: "Invalid Employee ID or Password. (Demo: admin / factory123)" };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("factorymind_auth");
    localStorage.removeItem("factorymind_user");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
