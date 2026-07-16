import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

interface AddressModalProps {
  onClose: () => void;
  onSave: (formData: any) => void;
  initialData: any;
}

export function AddressModal({ onClose, onSave, initialData }: AddressModalProps) {
  const [form, setForm] = useState(initialData);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="bg-white w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <form onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }} className="p-8 sm:p-12 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-serif text-zinc-900">{initialData.id || initialData._id ? 'Sửa địa chỉ' : 'Thêm địa chỉ mới'}</h3>
            <button type="button" onClick={onClose} className="h-12 w-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-all">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Loại địa chỉ</label>
              <input 
                type="text" 
                required
                placeholder="Ví dụ: Nhà riêng, Công ty..."
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Địa chỉ chi tiết</label>
              <textarea 
                required
                placeholder="Số nhà, tên đường, phường/xã..."
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                className="w-full h-32 rounded-[2rem] bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 p-6 text-sm outline-none transition-all resize-none" 
              />
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  checked={form.isDefault}
                  onChange={e => setForm({ ...form, isDefault: e.target.checked })}
                  className="peer sr-only" 
                />
                <div className="h-6 w-6 rounded-full border-2 border-zinc-200 peer-checked:border-rose-500 peer-checked:bg-rose-500 transition-all" />
                <CheckCircle2 className="absolute inset-0 h-6 w-6 text-white scale-0 peer-checked:scale-100 transition-transform" />
              </div>
              <span className="text-sm font-bold text-zinc-500 group-hover:text-zinc-900 transition-colors">Đặt làm địa chỉ mặc định</span>
            </label>
          </div>

          <button type="submit" className="w-full h-14 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-rose-500 transition-all shadow-xl shadow-zinc-900/10">
            {initialData.id || initialData._id ? 'Cập nhật' : 'Lưu địa chỉ'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
