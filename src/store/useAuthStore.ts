import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../lib/api';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  updateUser: (user: Partial<User>) => void;
  updateProfile: (profileData: any) => Promise<void>;
  logout: () => void;
  login: (credentials: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      updateUser: (updatedUser) => set((state) => ({
        user: state.user ? { ...state.user, ...updatedUser } : null
      })),
      updateProfile: async (profileData) => {
        const response: any = await api.put('/auth/profile', profileData);
        if (response.success) {
          set({ user: response.data });
        }
      },
      logout: () => set({ user: null, token: null }),
      login: async (credentials) => {
        const response: any = await api.post('/auth/login', credentials);
        if (response.success) {
          set({ user: response.data.user, token: response.data.token });
        }
      },
      register: async (userData) => {
        const response: any = await api.post('/auth/register', userData);
        if (response.success) {
          set({ user: response.data.user, token: response.data.token });
        }
      },
      fetchMe: async () => {
        const response: any = await api.get('/auth/me');
        if (response.success) {
          set({ user: response.data });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
