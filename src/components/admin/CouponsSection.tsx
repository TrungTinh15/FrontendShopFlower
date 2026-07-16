import React, { useState } from 'react';
import {
  Plus, Ticket, Trash2, Calendar, Users,
  CircleDollarSign, ShieldCheck
} from 'lucide-react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Button, FormControl, InputLabel, Select
} from '@mui/material';
import { adminService } from '../../services/api';
import { formatPrice } from '../../lib/utils';
import { toast } from 'react-hot-toast';

// Interface khớp hoàn toàn với Backend ICoupon
interface Coupon {
  _id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrderValue: number;
  maxDiscount: number | null;
  quantity: number;
  used: number;
  expiredAt: string;
}

export const CouponsSection = ({ coupons, fetchCoupons }: { coupons: Coupon[], fetchCoupons: () => void }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // State khớp với Schema: type, value, minOrderValue, quantity, expiredAt
  const [formData, setFormData] = useState({
    code: '',
    type: 'percent', // Khớp enum: 'percent' | 'fixed'
    value: 0,
    minOrderValue: 0,
    maxDiscount: null as number | null,
    quantity: 1,
    expiredAt: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      // Chuyển đổi dữ liệu sang đúng kiểu Number trước khi gửi
      const payload = {
        ...formData,
        code: formData.code.toUpperCase().trim(),
        value: Number(formData.value),
        minOrderValue: Number(formData.minOrderValue),
        quantity: Number(formData.quantity),
        maxDiscount: formData.maxDiscount ? Number(formData.maxDiscount) : null,
        // expiredAt sẽ được gửi dưới dạng string date, Mongoose sẽ tự convert sang Date
      };

      await adminService.createCoupon(payload);
      toast.success("Đã tạo mã giảm giá thành công!");
      fetchCoupons();
      setOpen(false);

      // Reset form
      setFormData({
        code: '', type: 'percent', value: 0, minOrderValue: 0,
        maxDiscount: null, quantity: 1, expiredAt: ''
      });
    } catch (error: any) {
      const msg = error.response?.data?.message || "Lỗi khi tạo mã. Vui lòng kiểm tra lại.";
      toast.error(msg);
      console.error("Lỗi 500 chi tiết:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Xóa mã này khỏi hệ thống?")) return;
    try {
      await adminService.deleteCoupon(id);
      toast.success("Đã xóa");
      fetchCoupons();
    } catch (error) {
      toast.error("Không thể xóa mã");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-bold text-zinc-900">Chiến dịch ưu đãi</h2>
          <p className="text-sm text-zinc-400 font-serif italic">Khớp dữ liệu Flora Coupon Schema</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-2xl hover:bg-rose-500 transition-all shadow-xl shadow-zinc-200 text-[11px] font-bold uppercase tracking-widest"
        >
          <Plus size={16} /> Tạo Voucher Mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <div key={coupon._id} className="group relative bg-white border border-zinc-100 rounded-[2.5rem] p-6 shadow-sm hover:shadow-xl transition-all overflow-hidden">
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#FDFCFB] border-r border-zinc-100 rounded-full"></div>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#FDFCFB] border-l border-zinc-100 rounded-full"></div>

            <div className="flex justify-between items-start mb-6">
              <div className="h-14 w-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                <Ticket size={28} />
              </div>
              <button onClick={() => handleDelete(coupon._id)} className="p-2 text-zinc-300 hover:text-red-500 rounded-xl transition-colors">
                <Trash2 size={18} />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{coupon.code}</h3>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck size={12} className="text-teal-500" />
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  {coupon.type === 'percent' ? 'Giảm theo %' : 'Giảm tiền mặt'}
                </span>
              </div>
            </div>

            <div className="bg-zinc-50 rounded-3xl p-4 flex items-center justify-between border border-zinc-100/50 mb-6">
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Giá trị</p>
                <p className="text-lg font-bold text-rose-500">
                  {coupon.type === 'percent' ? `${coupon.value}%` : formatPrice(coupon.value)}
                </p>
              </div>
              <div className="h-10 w-[1px] bg-zinc-200"></div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-1">Tối thiểu</p>
                <p className="text-sm font-bold text-zinc-700">{formatPrice(coupon.minOrderValue)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-2 text-zinc-500">
                <Calendar size={14} className="text-rose-400" />
                <span className="text-[11px] font-medium">{new Date(coupon.expiredAt).toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500 justify-end">
                <Users size={14} className="text-rose-400" />
                <span className="text-[11px] font-medium">{coupon.used} / {coupon.quantity} lượt</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL FORM - KHỚP SCHEMA */}
      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { borderRadius: '2rem', p: 1 } }}>
        <DialogTitle className="font-serif text-2xl font-bold text-zinc-900">Thiết lập Voucher</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent className="space-y-4">
            <TextField
              fullWidth label="Mã giảm giá" variant="outlined" required
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              InputProps={{ sx: { borderRadius: '1.2rem' } }}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormControl fullWidth>
                <InputLabel>Loại giảm giá</InputLabel>
                <Select
                  value={formData.type}
                  label="Loại giảm giá"
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  sx={{ borderRadius: '1.2rem' }}
                >
                  <MenuItem value="percent">Phần trăm (%)</MenuItem>
                  <MenuItem value="fixed">Tiền mặt (VND)</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="Giá trị giảm" type="number" required
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                InputProps={{ sx: { borderRadius: '1.2rem' } }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Đơn tối thiểu" type="number"
                value={formData.minOrderValue}
                onChange={(e) => setFormData({ ...formData, minOrderValue: Number(e.target.value) })}
                InputProps={{ sx: { borderRadius: '1.2rem' } }}
              />
              <TextField
                label="Số lượng phát hành" type="number" required
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                InputProps={{ sx: { borderRadius: '1.2rem' } }}
              />
            </div>

            <TextField
              fullWidth label="Giảm tối đa (để trống nếu ko giới hạn)" type="number"
              value={formData.maxDiscount || ''}
              onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value ? Number(e.target.value) : null })}
              InputProps={{ sx: { borderRadius: '1.2rem' } }}
            />

            <TextField
              fullWidth label="Ngày hết hạn" type="date"
              InputLabelProps={{ shrink: true }} required
              value={formData.expiredAt}
              onChange={(e) => setFormData({ ...formData, expiredAt: e.target.value })}
              InputProps={{ sx: { borderRadius: '1.2rem' } }}
            />
          </DialogContent>
          <DialogActions className="p-6">
            <Button onClick={() => setOpen(false)} className="text-zinc-400 font-bold">Hủy</Button>
            <Button
              type="submit" disabled={loading} variant="contained"
              className="bg-zinc-900 hover:bg-rose-500 rounded-xl px-8 py-2.5 normal-case font-bold"
            >
              {loading ? 'Đang tạo...' : 'Xác nhận tạo mã'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </div>
  );
};