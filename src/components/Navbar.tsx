import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { SideCart } from './SideCart';
import { Badge, IconButton, Tooltip, Divider } from '@mui/material';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  // Lấy dữ liệu từ Cart Store
  const items = useCartStore((state) => state.items);
  const fetchCart = useCartStore((state) => state.fetchCart);

  // Tính toán số lượng icon badge một cách an toàn
  const cartCount = useMemo(() => {
    return items.reduce((acc, item) => acc + (item.quantity || 0), 0);
  }, [items]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Tự động lấy giỏ hàng khi user đăng nhập
  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user, fetchCart]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="bg-rose-500 py-2 text-center text-[10px] font-bold tracking-[0.2em] text-white uppercase">
          MIỄN PHÍ VẬN CHUYỂN CHO ĐƠN HÀNG TRÊN 2.000.000Đ
        </div>
        <nav className="w-full bg-white border-b border-zinc-100 shadow-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              <div className="flex items-center gap-12">
                <Link to="/" className="text-3xl font-serif font-light tracking-tighter text-zinc-900">
                  FLORA<span className="italic text-rose-500">.</span>
                </Link>
                <div className="hidden lg:flex items-center gap-8">
                  <Link to="/products" className="text-xs font-bold text-zinc-400 hover:text-rose-500 transition-colors tracking-widest uppercase">CỬA HÀNG</Link>
                  <Link to="/categories" className="text-xs font-bold text-zinc-400 hover:text-rose-500 transition-colors tracking-widest uppercase">DANH MỤC</Link>
                  <Link to="/contact" className="text-xs font-bold text-zinc-400 hover:text-rose-500 transition-colors tracking-widest uppercase">LIÊN HỆ</Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="text-xs font-bold text-rose-600 hover:text-rose-700 tracking-widest uppercase">ADMIN</Link>
                  )}
                </div>
              </div>

              {/* Search & Actions */}
              <div className="hidden lg:flex items-center gap-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const search = (e.target as any).search.value;
                    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search)}`);
                  }}
                  className="relative group"
                >
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 group-focus-within:text-rose-400 transition-colors" />
                  <input
                    type="text"
                    name="search"
                    placeholder="Tìm hoa..."
                    className="h-11 w-72 rounded-full border border-zinc-100 bg-zinc-50 pl-11 pr-4 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-rose-500/10 transition-all"
                  />
                </form>

                <div className="flex items-center gap-2">
                  <Tooltip title="Giỏ hàng">
                    <IconButton onClick={() => setIsCartOpen(true)} className="bg-zinc-50 hover:bg-rose-50 transition-colors">
                      <Badge badgeContent={cartCount} color="error" overlap="circular">
                        <ShoppingBag className="h-5 w-5 text-zinc-900" />
                      </Badge>
                    </IconButton>
                  </Tooltip>

                  {user ? (
                    <div className="flex items-center gap-2 pl-2 border-l border-zinc-100">
                      <Link to="/profile">
                        <Tooltip title="Hồ sơ">
                          <IconButton className="bg-zinc-50 hover:bg-zinc-100 transition-colors">
                            <User className="h-5 w-5 text-zinc-900" />
                          </IconButton>
                        </Tooltip>
                      </Link>
                      <Tooltip title="Đăng xuất">
                        <IconButton onClick={handleLogout} className="hover:bg-red-50 text-zinc-400 hover:text-red-500 transition-colors">
                          <LogOut className="h-5 w-5" />
                        </IconButton>
                      </Tooltip>
                    </div>
                  ) : (
                    <Link to="/login" className="flora-button-primary !py-3 !px-8 !text-[10px]">
                      ĐĂNG NHẬP
                    </Link>
                  )}
                </div>
              </div>

              {/* Mobile Icons */}
              <div className="flex lg:hidden items-center gap-4">
                <IconButton onClick={() => setIsCartOpen(true)}>
                  <Badge badgeContent={cartCount} color="error">
                    <ShoppingBag className="h-6 w-6" />
                  </Badge>
                </IconButton>
                <IconButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </IconButton>
              </div>
            </div>
          </div>

          {/* Mobile menu content... (giữ nguyên logic của bạn) */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-zinc-100 bg-white px-6 py-8 space-y-6">
              <Link to="/products" className="block text-xl font-serif text-zinc-900">CỬA HÀNG</Link>
              <Link to="/categories" className="block text-xl font-serif text-zinc-900">DANH MỤC</Link>
              <Link to="/contact" className="block text-xl font-serif text-zinc-900">LIÊN HỆ</Link>
            </div>
          )}
        </nav>
      </header>

      <div className="h-[116px]" />

      {/* SideCart Component */}
      <SideCart open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};