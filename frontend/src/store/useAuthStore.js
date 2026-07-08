// frontend/src/store/useAuthStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../lib/axios';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      // Login Action
      login: async (phone, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/login', { phone, password });
          set({ 
            user: response.data, 
            token: response.data.token, 
            isLoading: false 
          });
          return true;
        } catch (error) {
          set({ 
            error: error.response?.data?.message || 'Login failed', 
            isLoading: false 
          });
          return false;
        }
      },

      // Register Action
      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/register', userData);
          set({ 
            user: response.data, 
            token: response.data.token, 
            isLoading: false 
          });
          return true;
        } catch (error) {
          set({ 
            error: error.response?.data?.message || 'Registration failed', 
            isLoading: false 
          });
          return false;
        }
      },

      // Logout Action
      logout: () => {
        set({ user: null, token: null, error: null });
        // Optional: clear other stores or sessionStorage here if needed
      },
    }),
    {
      name: 'auth-storage', // The key used in localStorage
    }
  )
);

export default useAuthStore;