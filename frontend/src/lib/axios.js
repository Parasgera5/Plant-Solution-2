// frontend/src/lib/axios.js
import axios from 'axios';

// Set up a base instance so we don't have to type the full URL every time
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically attach the token if it exists in local storage
api.interceptors.request.use(
  (config) => {
    // Zustand persist middleware stores our auth state here by default
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const { state } = JSON.parse(authStorage);
      if (state.token) {
        config.headers.Authorization = `Bearer ${state.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;