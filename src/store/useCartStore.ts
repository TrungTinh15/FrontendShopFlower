import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../lib/api';

export interface CartItem {
  _id: string;
  productId: any; // Chứa thông tin sản phẩm (name, image...) sau khi populate
  quantity: number;
  price: number;
}

interface CartState {
  items: CartItem[];
  fetchCart: () => Promise<void>;
  addItem: (product: any, quantity: number) => Promise<void>;
  removeItem: (id: any) => Promise<void>;
  updateQuantity: (id: any, quantity: number) => Promise<void>;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      fetchCart: async () => {
        try {
          const response: any = await api.get('/cart');
          set({ items: response.items || [] });
        } catch (error) {
          set({ items: [] });
        }
      },

      addItem: async (product, quantity) => {
        try {
          await api.post('/cart', { productId: product._id, quantity });
          await get().fetchCart();
        } catch (error: any) {
          alert("Lỗi: " + (error.message || "Không thể thêm vào giỏ"));
        }
      },

      removeItem: async (idOrObj) => {
        try {
          // Ép kiểu ID về chuỗi để tránh lỗi [object Object]
          const id = typeof idOrObj === 'object' ? (idOrObj._id || idOrObj.id) : idOrObj;
          if (!id) return;
          await api.delete(`/cart/${id}`);
          await get().fetchCart();
        } catch (error) { }
      },

      updateQuantity: async (idOrObj, quantity) => {
        try {
          const id = typeof idOrObj === 'object' ? (idOrObj._id || idOrObj.id) : idOrObj;
          if (!id) return;
          if (quantity < 1) return get().removeItem(id);
          await api.put(`/cart/${id}`, { quantity });
          await get().fetchCart();
        } catch (error) { }
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);