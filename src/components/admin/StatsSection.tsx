import { formatPrice } from '../../lib/utils';
import { ArrowRight } from 'lucide-react';

interface StatsSectionProps {
  stats: any[];
  orders: any[];
}

const STATUS_STYLE: any = {
  pending: { label: 'Chờ xử lý', class: 'bg-amber-50 text-amber-600' },
  confirmed: { label: 'Đã xác nhận', class: 'bg-blue-50 text-blue-600' },
  shipping: { label: 'Đang giao', class: 'bg-indigo-50 text-indigo-600' },
  delivered: { label: 'Hoàn thành', class: 'bg-emerald-50 text-emerald-600' },
  cancelled: { label: 'Đã hủy', class: 'bg-red-50 text-red-600' },
};

export const StatsSection = ({ stats, orders = [] }: StatsSectionProps) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* STATS CARDS */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[2.5rem] border border-zinc-100 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className={`h-14 w-14 rounded-2xl flex items-center justify-center 
                ${stat.color === 'rose' ? 'bg-rose-50 text-rose-500' :
                  stat.color === 'amber' ? 'bg-amber-50 text-amber-500' :
                    stat.color === 'teal' ? 'bg-teal-50 text-teal-500' :
                      'bg-pink-50 text-pink-500'
                }`}
              >
                <stat.icon className="h-7 w-7" />
              </div>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">{stat.label}</p>
              <h3 className="mt-2 text-3xl font-serif text-zinc-900 tracking-tight">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* RECENT ORDERS TABLE */}
      <div className="rounded-[2.5rem] border border-zinc-100 bg-white p-10 shadow-sm">
        <div className="mb-10 flex items-center justify-between">
          <h3 className="text-xl font-serif text-zinc-900">Đơn hàng gần đây</h3>
          <button className="flex items-center gap-2 text-[10px] font-bold text-rose-500 uppercase tracking-widest">
            Xem tất cả <ArrowRight size={12} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-50 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                <th className="pb-6 pl-2">Mã đơn</th>
                <th className="pb-6">Khách hàng</th>
                <th className="pb-6">Ngày đặt</th>
                <th className="pb-6 text-right">Tổng cộng</th>
                <th className="pb-6 text-center">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {orders.slice(0, 5).map((order: any) => {
                const status = STATUS_STYLE[order.status] || STATUS_STYLE.pending;
                return (
                  <tr key={order._id} className="group hover:bg-zinc-50/50 transition-colors">
                    <td className="py-5 pl-2 font-mono text-xs font-bold text-zinc-900">
                      #{order.code || order._id?.slice(-6).toUpperCase()}
                    </td>
                    <td className="py-5 text-sm font-bold text-zinc-700">
                      {order.userId?.name || order.address?.fullName || 'N/A'}
                    </td>
                    <td className="py-5 text-sm text-zinc-400 italic">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString('vi-VN') : '--'}
                    </td>
                    <td className="py-5 text-right text-sm font-bold text-zinc-900">
                      {formatPrice(order.finalPrice || order.totalPrice || 0)}
                    </td>
                    <td className="py-5 text-center">
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-widest ${status.class}`}>
                        <span className="mr-1.5 h-1 w-1 rounded-full bg-current" />
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};