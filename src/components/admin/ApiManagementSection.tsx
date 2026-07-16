import { useState, useEffect } from 'react';
import {
  Globe,
  Activity,
  Server,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Code,
  Lock
} from 'lucide-react';
import api from '../../services/api'; // Đảm bảo đường dẫn này đúng với file api.ts của bạn

export const ApiManagementSection = () => {
  const [status, setStatus] = useState<'online' | 'offline' | 'checking'>('checking');
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Lấy Base URL từ Axios instance hoặc mặc định
  const baseUrl = api.defaults.baseURL || 'http://localhost:5000/api';

  const checkHealth = async () => {
    setIsRefreshing(true);
    const start = Date.now();
    try {
      // Gọi thử endpoint products để kiểm tra kết nối
      await api.get('/products');
      setStatus('online');
      setResponseTime(Date.now() - start);
    } catch (error) {
      console.error("API Health Check Failed:", error);
      setStatus('offline');
      setResponseTime(null);
    } finally {
      setTimeout(() => setIsRefreshing(false), 500); // Tạo độ trễ nhẹ cho hiệu ứng
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const endpoints = [
    { path: '/auth/login', method: 'POST', desc: 'Xác thực người dùng', auth: false },
    { path: '/products', method: 'GET', desc: 'Danh sách sản phẩm', auth: false },
    { path: '/orders/my', method: 'GET', desc: 'Đơn hàng cá nhân', auth: true },
    { path: '/admin/orders', method: 'GET', desc: 'Quản lý đơn hàng', auth: true },
    { path: '/cart', method: 'PUT', desc: 'Cập nhật giỏ hàng', auth: true },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* 1. API Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Card */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm relative overflow-hidden group">
          <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 transition-colors ${status === 'online' ? 'bg-emerald-500' : 'bg-red-500'}`} />

          <div className="flex items-center justify-between mb-8">
            <div className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-colors ${status === 'online' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'}`}>
              <Activity className="h-7 w-7" />
            </div>
            <button
              onClick={checkHealth}
              disabled={isRefreshing}
              className={`p-3 rounded-xl hover:bg-zinc-50 transition-all ${isRefreshing ? 'animate-spin text-rose-500' : 'text-zinc-400'}`}
            >
              <RefreshCw className="h-5 w-5" />
            </button>
          </div>

          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase mb-2">Trạng thái hệ thống</p>
          <div className="flex items-center gap-3">
            <h3 className={`text-2xl font-serif ${status === 'online' ? 'text-zinc-900' : 'text-red-600'}`}>
              {status === 'online' ? 'Kết nối tốt' : status === 'offline' ? 'Mất kết nối' : 'Đang kiểm tra...'}
            </h3>
            {status === 'online' && (
              <div className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
            )}
          </div>
        </div>

        {/* Latency Card */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm group">
          <div className="h-14 w-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-8">
            <Server className="h-7 w-7" />
          </div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase mb-2">Độ trễ trung bình</p>
          <h3 className="text-2xl font-serif text-zinc-900">
            {responseTime ? `${responseTime} ms` : '--'}
            <span className="text-sm font-sans text-zinc-400 ml-2 font-normal italic">
              {responseTime && responseTime < 200 ? '(Rất nhanh)' : responseTime ? '(Ổn định)' : ''}
            </span>
          </h3>
        </div>

        {/* Security Card */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm">
          <div className="h-14 w-14 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mb-8">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase mb-2">Giao thức bảo mật</p>
          <h3 className="text-2xl font-serif text-zinc-900">JWT / Bearer</h3>
        </div>
      </div>

      {/* 2. Connection Config */}
      <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between bg-zinc-50/30">
          <div>
            <h3 className="text-xl font-serif text-zinc-900">Cổng kết nối API</h3>
            <p className="text-sm text-zinc-400 font-serif italic mt-1">Thông tin môi trường và điểm cuối</p>
          </div>
          <Globe className="h-6 w-6 text-zinc-300" />
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase ml-2">Base URL</label>
              <div className="flex items-center gap-3 p-4 bg-zinc-900 rounded-2xl text-zinc-300">
                <code className="text-xs flex-1 font-mono tracking-tight">{baseUrl}</code>
                <ExternalLink className="h-4 w-4 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase ml-2">Môi trường</label>
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-[0.2em]">Development Server</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 bg-amber-50/50 rounded-[2rem] border border-amber-100">
            <AlertCircle className="h-6 w-6 text-amber-500 shrink-0" />
            <div className="text-xs text-amber-800 leading-relaxed font-medium">
              <strong className="uppercase tracking-widest block mb-1">Cảnh báo hệ thống:</strong>
              Mọi thay đổi cấu hình tại đây sẽ ảnh hưởng trực tiếp đến khả năng truy xuất dữ liệu của ứng dụng Flora. Hãy chắc chắn Server Backend đang hoạt động trước khi làm mới.
            </div>
          </div>
        </div>
      </div>

      {/* 3. Endpoints List */}
      <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
          <h3 className="text-xl font-serif text-zinc-900">Endpoints Documentation</h3>
          <div className="bg-zinc-50 px-4 py-1.5 rounded-full text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
            {endpoints.length} Active Routes
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-5 text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Method</th>
                <th className="px-8 py-5 text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Endpoint</th>
                <th className="px-8 py-5 text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Mô tả</th>
                <th className="px-8 py-5 text-[10px] font-bold tracking-widest text-zinc-400 uppercase text-right">Auth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {endpoints.map((ep, idx) => (
                <tr key={idx} className="group hover:bg-zinc-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${ep.method === 'GET' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                      {ep.method}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-mono text-xs text-zinc-600">{ep.path}</td>
                  <td className="px-8 py-6 text-sm text-zinc-500 font-serif italic">{ep.desc}</td>
                  <td className="px-8 py-6 text-right">
                    {ep.auth ? (
                      <span className="inline-flex items-center gap-1.5 text-rose-500">
                        <Lock className="h-3 w-3" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Required</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Public</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};