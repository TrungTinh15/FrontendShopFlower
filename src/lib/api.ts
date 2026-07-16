import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const api = axios.create({
  // Tự động chuyển đổi giữa localhost (dev) và domain thật (prod)
  // baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    // Trả về object lỗi chi tiết từ backend hoặc message mặc định
    return Promise.reject(error.response?.data || { message: error.message });
  }
);

export default api;