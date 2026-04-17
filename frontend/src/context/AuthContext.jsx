import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const API = "http://localhost:5002/api/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
    setLoading(false);
  }, []);

  // ================= LOGIN =================
  const login = async (email, password) => {
    try {
      const { data } = await axios.post(`${API}/login`, {
        email,
        password
      });

      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));

      return { success: true };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Login failed"
      };
    }
  };

  // ================= REGISTER =================
  const register = async (name, email, password, role) => {
    try {
      const { data } = await axios.post(`${API}/register`, {
        name,
        email,
        password,
        role
      });

      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));

      return { success: true };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Registration failed"
      };
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};