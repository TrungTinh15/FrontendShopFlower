import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const API_URL = (import.meta as any).env.VITE_API_URL || 'https://api.example.com/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
