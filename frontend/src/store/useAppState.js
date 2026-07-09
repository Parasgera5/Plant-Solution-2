// frontend/src/store/useAppState.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppState = create(
  persist(
    (set) => ({
      activeTab: 'disease',
      userLocation: '',
      targetPlant: '',
      
      setActiveTab: (tab) => set({ activeTab: tab }),
      setUserLocation: (loc) => set({ userLocation: loc }),
      setTargetPlant: (plant) => set({ targetPlant: plant }),
    }),
    {
      name: 'workspace-storage', // Key in localStorage
    }
  )
);

export default useAppState;