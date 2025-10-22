// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { apiService } from "../services/apiService";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      setUser({ ...JSON.parse(userData), token });
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      console.log("🔐 Attempting login with:", credentials);
      const response = await apiService.login(credentials);
      console.log("✅ Login response:", response);

      // Store user data properly from backend response
      const userData = {
        username: response.username,
        firstName: response.firstName,
        lastName: response.lastName,
        email: response.email,
        role: response.role,
        status: response.status,
      };

      console.log("💾 Storing user data:", userData);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", "demo-token");
      setUser({ ...userData, token: "demo-token" });

      return { success: true, data: response };
    } catch (error) {
      console.error("❌ Login error:", error);
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      console.log("📝 Attempting registration with:", userData);
      const response = await apiService.register(userData);
      console.log("✅ Registration response:", response);

      return { success: true, data: response };
    } catch (error) {
      console.error("❌ Registration error:", error);
      return { success: false, error: error.message };
    }
  };

  const signup = async (username, email, password, firstName, lastName) => {
    const userData = {
      username,
      email,
      password,
      firstName,
      lastName,
    };
    return await register(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    signup,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
