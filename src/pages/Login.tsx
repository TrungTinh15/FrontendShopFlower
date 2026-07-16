import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { authService } from '../services/api';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await authService.login({ email, password });
      const { token, ...user } = response;
      setAuth(user, token);
      navigate('/');
    } catch (err: any) {
      console.log('ERROR:', err);
      setError(err.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-sm border border-zinc-100"
      >
        <div className="text-center mb-12">
          <Link to="/" className="text-4xl font-serif font-light tracking-tighter text-zinc-900 mb-6 block">
            FLORA<span className="italic text-rose-500">.</span>
          </Link>
          <h2 className="text-2xl font-serif text-zinc-900 mb-2">Chào mừng trở lại</h2>
          <p className="text-sm text-zinc-400 font-serif italic">Đăng nhập để tiếp tục trải nghiệm mua sắm</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 text-xs font-bold tracking-widest uppercase text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Email</label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@flora.vn"
                className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 pl-14 pr-6 text-sm outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between ml-4">
              <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">Mật khẩu</label>
              <Link to="/forgot-password" title="Quên mật khẩu?" className="text-[10px] font-bold tracking-widest text-rose-500 uppercase hover:text-rose-600">Quên?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 pl-14 pr-14 text-sm outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-zinc-500 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 rounded-full bg-zinc-900 text-white text-sm font-bold tracking-widest uppercase hover:bg-rose-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "ĐANG XỬ LÝ..." : "ĐĂNG NHẬP"}
            {!isLoading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-zinc-50 text-center">
          <p className="text-sm text-zinc-400 font-serif italic">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-rose-500 font-bold not-italic hover:text-rose-600 transition-colors">Đăng ký ngay</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
