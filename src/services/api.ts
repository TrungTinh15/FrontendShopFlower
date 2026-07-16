import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

// 1. Cấu hình Axios Instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Interceptor cho Request (Thêm Token bảo mật)
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 3. Interceptor cho Response (Xử lý dữ liệu và lỗi tập trung)
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

export default api;

// 4. Quản lý các dịch vụ API (Centralized Services)

// 🔐 Xác thực & Người dùng (/auth)
export const authService = {
  register: (data: any) => api.post('/auth/register', data),
  login: (credentials: any) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// 🌸 Sản phẩm (/products)
export const productService = {
  getProducts: (params?: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  getStock: (id: string) => api.get(`/products/${id}/stock`),
  getCategories: () => api.get('/categories'),
};

// 🛒 Giỏ hàng (/cart)
export const cartService = {
  getCart: () => api.get('/cart'),
  addToCart: (data: { productId: string; quantity: number; isSelected?: boolean }) => api.post('/cart', data),
  updateItem: (id: string, data: { quantity?: number; isSelected?: boolean }) => api.put(`/cart/item/${id}`, data),
  removeItem: (id: string) => api.delete(`/cart/item/${id}`),
};

// 📦 Đơn hàng (/orders)
export const orderService = {
  createOrder: (data: any) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getOrders: () => api.get('/orders'),
  getOrderById: (id: string) => api.get(`/orders/${id}`),
  cancelOrder: (id: string) => api.put(`/orders/${id}/cancel`),
};

// 💳 Thanh toán (/payment)
export const paymentService = {
  createPaymentUrl: (data: { orderId: string; method: string }) => api.post('/payment/create-url', data),
  handleCallback: (data: any) => api.post('/payment/callback', data),
};

// ⭐️ Đánh giá (/reviews)
export const reviewService = {
  createReview: (data: { productId: string; rating: number; comment: string }) => api.post('/reviews', data),
  getByProduct: (productId: string) => api.get(`/reviews/product/${productId}`),
};

// 🛠️ Quản trị viên (/admin)
export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getOrders: () => api.get('/admin/orders'),
  updateOrderStatus: (id: string, status: string) => api.put(`/admin/orders/${id}/status`, { status }),

  getProducts: () => api.get('/admin/products'),
  createProduct: (data: any) => api.post('/admin/products', data),
  updateProduct: (id: string, data: any) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/admin/products/${id}`),

  getUsers: () => api.get('/admin/users'),
  createUser: (data: any) => api.post('/admin/users/create', data),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  getMessages: () => api.get('/admin/messages'),
  updateMessageStatus: (id: string, status: string) => api.put(`/admin/messages/${id}`, { status }),

  getCoupons: () => api.get('/admin/coupons'),
  createCoupon: (couponData: any) => api.post('/admin/coupons', couponData),
  updateCoupon: (id: string, couponData: any) => api.put(`/coupons/${id}`, couponData),
  deleteCoupon: (id: string) => api.delete(`/coupons/${id}`),
};

// 📞 Liên hệ & Tiện ích
export const contactService = {
  sendMessage: (data: any) => api.post('/contact', data),
  seedData: () => api.post('/seed'),
};
