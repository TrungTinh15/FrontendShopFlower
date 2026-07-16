import { useState, useEffect, useMemo } from 'react';
import { Search, MoreVertical, Inbox, RefreshCw, Clock, CheckCircle, Truck, XCircle, AlertCircle } from 'lucide-react';
import { adminService } from '../../services/api';
import { formatPrice } from '../../lib/utils';
import { Pagination } from './Pagination';
import { toast } from 'react-hot-toast';

const STATUS_CONFIG: any = {
  pending: { label: 'Chờ xử lý', class: 'bg-amber-50 text-amber-600', icon: Clock },
  confirmed: { label: 'Đã xác nhận', class: 'bg-blue-50 text-blue-600', icon: CheckCircle },
  shipping: { label: 'Đang giao', class: 'bg-indigo-50 text-indigo-600', icon: Truck },
  delivered: { label: 'Hoàn thành', class: 'bg-emerald-50 text-emerald-600', icon: CheckCircle },
  cancelled: { label: 'Đã hủy', class: 'bg-red-50 text-red-600', icon: XCircle },
};

export const OrdersSection = () => {
  const [orders, setOrders] = useState<any[]>([]); // Khởi tạo là mảng rỗng
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const ITEMS_PER_PAGE = 8;

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response: any = await adminService.getOrders();

      // FIX TẠI ĐÂY: Lấy mảng orders từ object response
      if (response && response.orders) {
        setOrders(response.orders);
      } else if (Array.isArray(response)) {
        setOrders(response);
      }
    } catch (error: any) {
      console.error("Lỗi fetch:", error);
      toast.error('Không thể tải danh sách đơn hàng');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Logic lọc dữ liệu
  const filteredOrders = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return orders.filter((o: any) => {
      // Xử lý khi userId bị null (như trong dữ liệu bạn gửi)
      const customerName = o.userId?.name || o.address?.fullName || 'Khách vãng lai';
      const orderCode = o.code || '';
      const orderId = o._id || '';

      return (
        customerName.toLowerCase().includes(query) ||
        orderCode.toLowerCase().includes(query) ||
        orderId.toLowerCase().includes(query)
      );
    });
  }, [orders, searchQuery]);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredOrders.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredOrders, currentPage]);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await adminService.updateOrderStatus(id, status);
      toast.success('Cập nhật thành công');
      fetchOrders();
      setActiveMenu(null);
    } catch (error: any) {
      toast.error('Lỗi khi cập nhật trạng thái');
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <RefreshCw className="h-10 w-10 text-rose-500 animate-spin mb-4" />
        <p className="text-zinc-400 font-serif italic text-sm">Đang đồng bộ dữ liệu đơn hàng...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Thanh tìm kiếm */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Tìm theo tên khách hoặc mã đơn..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-zinc-100 outline-none focus:border-rose-500 transition-all text-sm shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button onClick={fetchOrders} className="p-3 bg-white border border-zinc-100 rounded-xl hover:bg-zinc-50">
          <RefreshCw className="h-4 w-4 text-zinc-600" />
        </button>
      </div>

      {/* Bảng đơn hàng */}
      <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-50 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                <th className="px-8 py-6">Mã đơn</th>
                <th className="px-6 py-6">Khách hàng</th>
                <th className="px-6 py-6 text-center">Trạng thái</th>
                <th className="px-6 py-6 text-right">Tổng tiền</th>
                <th className="px-8 py-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {paginatedOrders.length > 0 ? (
                paginatedOrders.map((order: any) => {
                  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                  return (
                    <tr key={order._id} className="group hover:bg-zinc-50/50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="font-mono text-xs font-bold text-zinc-900 uppercase">
                          #{order.code || order._id.slice(-6)}
                        </p>
                        <p className="text-[10px] text-zinc-400 mt-1 uppercase font-bold">
                          {order.paymentMethod}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-zinc-700">
                          {order.userId?.name || order.address?.fullName || 'Khách vãng lai'}
                        </p>
                        <p className="text-[10px] text-zinc-400">{order.address?.phone || 'Không có sđt'}</p>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${status.class}`}>
                          <status.icon className="w-3 h-3 mr-1.5" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="text-sm font-bold text-zinc-900">{formatPrice(order.finalPrice)}</span>
                      </td>
                      <td className="px-8 py-5 text-right relative">
                        <button
                          onClick={() => setActiveMenu(activeMenu === order._id ? null : order._id)}
                          className="p-2 hover:bg-white rounded-xl shadow-none hover:shadow-sm text-zinc-400"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {activeMenu === order._id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
                            <div className="absolute right-8 top-12 w-48 bg-white border border-zinc-100 rounded-2xl shadow-xl z-20 p-2">
                              {['pending', 'confirmed', 'shipping', 'delivered', 'cancelled'].map((st) => (
                                <button
                                  key={st}
                                  onClick={() => handleUpdateStatus(order._id, st)}
                                  className="w-full text-left px-4 py-2 text-[11px] font-bold uppercase hover:bg-zinc-50 rounded-lg"
                                >
                                  {STATUS_CONFIG[st].label}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-24 text-center">
                    <Inbox className="h-10 w-10 text-zinc-200 mx-auto mb-4" />
                    <p className="text-zinc-400 text-sm font-serif italic">Không có dữ liệu đơn hàng nào hiển thị</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};