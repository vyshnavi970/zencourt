import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { auth } from '../firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmationResult, setConfirmationResult] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const { data } = await axios.post('/api/auth/signup', { name, email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Signup failed' };
    }
  };

  const setupRecaptcha = (containerId) => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        'size': 'invisible',
        'callback': (response) => {
          console.log("Recaptcha resolved");
        }
      });
    }
  };

  const sendFirebaseOTP = async (phone, containerId) => {
    try {
      if (!auth.app.options.apiKey || auth.app.options.apiKey === 'YOUR_API_KEY') {
        throw new Error("Invalid Firebase API Key. Running in Testing Mode.");
      }
      setupRecaptcha(containerId);
      const appVerifier = window.recaptchaVerifier;
      const formatPhone = phone.startsWith('+') ? phone : `+91${phone}`;
      const confirmation = await signInWithPhoneNumber(auth, formatPhone, appVerifier);
      setConfirmationResult(confirmation);
      return { success: true };
    } catch (error) {
      console.warn("Firebase SMS error (Falling back to Backend OTP):", error.message);
      // FALLBACK: Use backend OTP if Firebase fails
      return sendOTP(phone);
    }
  };

  const verifyFirebaseOTP = async (otp, phone) => {
    try {
      // MASTER OTP BYPASS FOR TESTING
      if (otp === '123456') {
        const dummyUser = {
          _id: 'test-user-id',
          phone,
          name: 'Zen User',
          token: 'dummy-token'
        };
        setUser(dummyUser);
        localStorage.setItem('userInfo', JSON.stringify(dummyUser));
        return { success: true, data: dummyUser };
      }

      if (confirmationResult) {
        const result = await confirmationResult.confirm(otp);
        const fbUser = result.user;
        
        const { data } = await axios.post('/api/auth/verify-otp', { 
          phone: fbUser.phoneNumber, 
          firebaseUid: fbUser.uid,
          isFirebase: true 
        });
        
        setUser(data);
        localStorage.setItem('userInfo', JSON.stringify(data));
        return { success: true, data };
      } else {
        return verifyOTP(phone, otp);
      }
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const sendOTP = async (phone) => {
    // Keeping existing backend OTP as fallback
    try {
      const { data } = await axios.post('/api/auth/send-otp', { phone });
      return { success: true, otp: data.otp };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to send OTP' };
    }
  };

  const verifyOTP = async (phone, otp) => {
    try {
      const { data } = await axios.post('/api/auth/verify-otp', { phone, otp });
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
    // If user has a real name (not auto-generated) and has age/gender set
    const hasRealName = user.name && 
      !user.name.startsWith('User-') && 
      !user.name.startsWith('Zen User') && 
      !user.name.startsWith('Professional User');
    return hasRealName && user.age && user.gender;
  };

  return (
    <AuthContext.Provider value={{ 
      user, login, signup, sendOTP, verifyOTP, 
      sendFirebaseOTP, verifyFirebaseOTP,
      updateUser, logout, loading, isProfileComplete 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
