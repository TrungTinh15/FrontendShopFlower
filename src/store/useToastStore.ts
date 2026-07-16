import { create } from 'zustand';

interface ToastState {
  show: boolean;
  message: string;
  submessage: string;
  showToast: (message: string, submessage: string) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  show: false,
  message: '',
  submessage: '',
  showToast: (message, submessage) => {
    set({ show: true, message, submessage });
    setTimeout(() => {
      set({ show: false });
    }, 3000);
  },
  hideToast: () => set({ show: false }),
}));
