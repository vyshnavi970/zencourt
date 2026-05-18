import axios from 'axios';

// Set the base URL for axios based on the environment
const API_URL = import.meta.env.VITE_API_URL || ''; // Empty string means use same-origin (Vite proxy)

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
