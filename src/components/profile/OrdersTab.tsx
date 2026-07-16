import { CheckCircle2, Clock, AlertCircle, Truck, Package, ChevronRight, HelpCircle } from 'lucide-react';
import { formatPrice } from '../../lib/utils';
import { Order } from '../../types';

interface OrdersTabProps {
  orders: Order[];
  isLoading: boolean;
  onViewDetail: (order: Order) => void;
}

// 1. Đồng bộ cấu hình trạng thái khớp với Backend (pending, confirmed, shipping, delivered, cancelled)
const STATUS_CONFIG: any = {
  pending: {
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    icon: Clock,
    label: 'Chờ xử lý'
  },
  confirmed: {
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    icon: CheckCircle2,
    label: 'Đã xác nhận'
  },
  shipping: {
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    icon: Truck,
    label: 'Đang giao'
  },
  delivered: {
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    icon: CheckCircle2,
    label: 'Đã giao'
  },
  cancelled: {
    color: 'text-red-500',
    bg: 'bg-red-50',
    icon: AlertCircle,
    label: 'Đã hủy'
  }
};

export function OrdersTab({ orders, isLoading, onViewDetail }: OrdersTabProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-rose-500 mb-4"></div>
        <p className="text-zinc-400 text-sm font-medium font-serif italic">Đang tải lịch sử đơn hàng...</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="py-24 text-center bg-white rounded-[2.5rem] border border-dashed border-zinc-200">
        <div className="bg-zinc-50 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-300">
          <Package className="h-10 w-10" />
        </div>
        <h3 className="text-zinc-900 font-serif text-xl mb-2">Chưa có đơn hàng nào</h3>
        <p className="text-zinc-400 italic font-serif">Lịch sử mua sắm của bạn sẽ xuất hiện tại đây.</p>
      </div>
    );
  }

  return (
    <section className="animate-in fade-in duration-700">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-serif text-zinc-900">Lịch sử đơn hàng</h2>
        <span className="text-[10px] font-bold bg-zinc-100 px-4 py-1.5 rounded-full text-zinc-500 uppercase tracking-[0.1em]">
          {orders.length} Đơn hàng
        </span>
      </div>

      <div className="space-y-4">
        {orders.map((order: any) => {
          // Lấy config dựa trên status, nếu không có thì dùng mặc định
          const status = STATUS_CONFIG[order.status] || {
            color: 'text-zinc-400',
            bg: 'bg-zinc-50',
            icon: HelpCircle,
            label: order.status
          };
          const StatusIcon = status.icon;

          return (
            <div
              key={order._id}
              onClick={() => onViewDetail(order)}
              className="group bg-white p-6 rounded-[2.2rem] border border-zinc-100 shadow-sm hover:shadow-md hover:border-rose-100 transition-all cursor-pointer flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6 w-full md:w-auto">
                {/* Icon trạng thái */}
                <div className={`h-16 w-16 shrink-0 rounded-[1.2rem] flex items-center justify-center transition-transform group-hover:scale-110 ${status.bg} ${status.color}`}>
                  <StatusIcon className="h-7 w-7" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                      #{order.code || order._id?.slice(-6).toUpperCase()}
                    </p>
                    <span className="h-1 w-1 rounded-full bg-zinc-200" />
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <p className="text-base font-bold text-zinc-900">
                    {order.items?.length || 0} sản phẩm
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-8">
                <div className="text-left md:text-right">
                  {/* Sửa từ totalAmount thành finalPrice để khớp dữ liệu trả về */}
                  <p className="text-lg font-bold text-zinc-900 leading-none mb-2.5">
                    {formatPrice(order.finalPrice || order.totalAmount)}
                  </p>
                  <span className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[9px] font-bold tracking-[0.1em] uppercase ${status.bg} ${status.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full mr-2 ${status.color.replace('text', 'bg')} ${order.status !== 'delivered' && order.status !== 'cancelled' ? 'animate-pulse' : ''}`} />
                    {status.label}
                  </span>
                </div>

                <div className="h-11 w-11 rounded-full border border-zinc-50 flex items-center justify-center group-hover:bg-rose-50 group-hover:text-rose-500 transition-all text-zinc-300">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}