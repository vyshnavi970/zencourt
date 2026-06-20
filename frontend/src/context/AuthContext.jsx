import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const { data } = await api.post('/api/auth/signup', { name, email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Signup failed' };
    }
  };

  const sendOTP = async (phone) => {
    try {
      const { data } = await api.post('/api/auth/send-otp', { phone });
      return { success: true, otp: data.otp };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to send OTP' };
    }
  };

  const verifyOTP = async (phone, otp, name) => {
    try {
      const payload = { phone, otp };
      if (name) payload.name = name;
      const { data } = await api.post('/api/auth/verify-otp', payload);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true, data };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Verification failed' };
    }
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('userInfo', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  // Helper to check if profile is complete
  const isProfileComplete = () => {
    if (!user) return false;
    const hasRealName = user.name && 
      !user.name.startsWith('User-') && 
      !user.name.startsWith('Zen User') && 
      !user.name.startsWith('Professional User');
    return hasRealName && user.age && user.gender;
  };

  return (
    <AuthContext.Provider value={{ 
      user, login, signup, sendOTP, verifyOTP,
      updateUser, logout, loading, isProfileComplete 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
