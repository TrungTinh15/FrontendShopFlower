import { motion } from 'framer-motion';
import { X, CheckCircle2, Clock, Truck, MapPin, CreditCard } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

// Helper để lấy màu và label cho trạng thái (Khớp với backend: pending, confirmed, shipping, delivered, cancelled)
const getStatusData = (status: string) => {
  switch (status) {
    case 'pending': return { label: 'Chờ xử lý', color: 'text-amber-500', bg: 'bg-amber-50', icon: Clock };
    case 'confirmed': return { label: 'Đã xác nhận', color: 'text-blue-500', bg: 'bg-blue-50', icon: CheckCircle2 };
    case 'shipping': return { label: 'Đang giao', color: 'text-rose-500', bg: 'bg-rose-50', icon: Truck };
    case 'delivered': return { label: 'Hoàn thành', color: 'text-emerald-500', bg: 'bg-emerald-50', icon: CheckCircle2 };
    case 'cancelled': return { label: 'Đã hủy', color: 'text-red-500', bg: 'bg-red-50', icon: X };
    default: return { label: 'Không xác định', color: 'text-zinc-500', bg: 'bg-zinc-50', icon: Clock };
  }
};

export function OrderDetailModal({ order, onClose }: { order: any, onClose: () => void }) {
  const statusData = getStatusData(order.status);
  const addr = order.address || {}; // Backend dùng trường "address"

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between bg-zinc-50/30">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-serif text-zinc-900">Đơn hàng {order.code}</h3>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusData.bg} ${statusData.color}`}>
                {statusData.label}
              </span>
            </div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mt-1">ID: {order._id}</p>
          </div>
          <button onClick={onClose} className="h-10 w-10 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-all">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 sm:p-10 space-y-10 custom-scrollbar">
          {/* Progress Timeline (Chỉ hiện nếu không phải đơn bị hủy) */}
          {order.status !== 'cancelled' && (
            <div className="flex items-center justify-between relative px-4">
              <div className="absolute top-[18px] left-10 right-10 h-0.5 bg-zinc-100 z-0" />
              {[
                { key: 'pending', label: 'Đặt hàng' },
                { key: 'confirmed', label: 'Xác nhận' },
                { key: 'shipping', label: 'Giao hàng' },
                { key: 'delivered', label: 'Thành công' }
              ].map((step, i) => {
                const steps = ['pending', 'confirmed', 'shipping', 'delivered'];
                const isActive = steps.indexOf(order.status) >= i;
                return (
                  <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${isActive ? 'bg-rose-500 text-white' : 'bg-zinc-100 text-zinc-300'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? 'text-zinc-900' : 'text-zinc-300'}`}>{step.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Items List */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Sản phẩm đã chọn</h4>
            <div className="space-y-3">
              {order.items?.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-3xl border border-zinc-50 hover:bg-zinc-50/50 transition-colors">
                  <div className="h-16 w-16 rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0">
                    <img
                      src={item.product?.images?.[0] || item.product?.image || 'https://images.unsplash.com/photo-1522673607200-1648832cee98?w=200'}
                      alt="" className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-zinc-900 line-clamp-1 uppercase">{item.productName || 'Sản phẩm'}</p>
                    <p className="text-[10px] text-zinc-400 font-medium">Số lượng: {item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <p className="text-sm font-bold text-rose-500">{formatPrice(item.total)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-rose-500" />
                <h4 className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Thông tin giao hàng</h4>
              </div>
              <div className="text-sm text-zinc-600 space-y-1 bg-zinc-50 p-5 rounded-3xl">
                <p className="font-bold text-zinc-900">{addr.fullName || 'Người nhận'}</p>
                <p>{addr.phone}</p>
                <p className="leading-relaxed">{addr.detail}, {addr.ward}, {addr.district}, {addr.province}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-3 w-3 text-rose-500" />
                <h4 className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Thanh toán & Ghi chú</h4>
              </div>
              <div className="text-sm text-zinc-600 space-y-3 bg-zinc-50 p-5 rounded-3xl">
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase">Phương thức</p>
                  <p className="font-medium text-zinc-900">{order.paymentMethod === 'cod' ? 'Tiền mặt (COD)' : 'Chuyển khoản'}</p>
                </div>
                {order.note && (
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase">Ghi chú</p>
                    <p className="italic">"{order.note}"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer: Summary */}
        <div className="p-8 sm:p-10 bg-zinc-900 text-white">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <span>Tổng tiền hàng</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <span>Phí vận chuyển</span>
              <span>+ {formatPrice(order.shippingFee || 0)}</span>
            </div>
            <div className="flex justify-between items-center mt-2 pt-4 border-t border-white/10">
              <span className="text-xl font-serif">Tổng thanh toán</span>
              <span className="text-2xl font-bold text-rose-400">{formatPrice(order.finalPrice)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}