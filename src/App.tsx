import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Categories } from './pages/Categories';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/AdminDashboard';
import { AddProduct } from './pages/AddProduct';
import { EditProduct } from './pages/EditProduct';
import { Cart } from './pages/Cart';
import { FAQ } from './pages/FAQ';
import { Shipping } from './pages/Shipping';
import { Returns } from './pages/Returns';
import { Deals } from './pages/Deals';
import { Toast } from './components/Toast';

import { useAuthStore } from './store/useAuthStore';

export default function App() {
  const { user } = useAuthStore();
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {!isAdminPage && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail key={location.pathname} />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
          <Route path="/admin/products/new" element={user?.role === 'admin' ? <AddProduct /> : <Navigate to="/" />} />
          <Route path="/admin/products/:id/edit" element={user?.role === 'admin' ? <EditProduct /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {!isAdminPage && (
        <footer className="border-t border-zinc-100 bg-[#FDFCFB] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-4">
              <div className="space-y-8">
                <Link to="/" className="text-3xl font-serif font-light tracking-tighter text-zinc-900">
                  FLORA<span className="italic text-rose-500">.</span>
                </Link>
                <p className="text-sm text-zinc-400 leading-relaxed font-serif italic">
                  Mang nghệ thuật hoa tươi vào không gian sống của bạn. Mỗi bông hoa là một câu chuyện tình yêu và sự tinh tế.
                </p>
              </div>
              <div>
                <h4 className="mb-8 text-xs font-bold text-zinc-900 tracking-widest uppercase">Cửa hàng</h4>
                <ul className="space-y-4 text-sm text-zinc-400">
                  <li><Link to="/products" className="hover:text-rose-500 transition-colors">Tất cả sản phẩm</Link></li>
                  <li><Link to="/categories" className="hover:text-rose-500 transition-colors">Chủ đề hoa</Link></li>
                  <li><Link to="/deals" className="hover:text-rose-500 transition-colors">Bộ sưu tập mới</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-8 text-xs font-bold text-zinc-900 tracking-widest uppercase">Dịch vụ</h4>
                <ul className="space-y-4 text-sm text-zinc-400">
                  <li><Link to="/faq" className="hover:text-rose-500 transition-colors">Chăm sóc hoa</Link></li>
                  <li><Link to="/shipping" className="hover:text-rose-500 transition-colors">Giao hàng hỏa tốc</Link></li>
                  <li><Link to="/returns" className="hover:text-rose-500 transition-colors">Chính sách bảo hành</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-8 text-xs font-bold text-zinc-900 tracking-widest uppercase">Liên hệ</h4>
                <ul className="space-y-4 text-sm text-zinc-400">
                  <li><Link to="/contact" className="hover:text-rose-500 transition-colors">Trang liên hệ</Link></li>
                  <li className="flex items-center gap-2">Email: <span className="text-zinc-900">letrungtinhto2017@gmail.com</span></li>
                  <li className="flex items-center gap-2">Hotline: <span className="text-zinc-900">0787807839</span></li>
                  <li className="flex items-center gap-2">Địa chỉ: <span className="text-zinc-900">Cần Thơ</span></li>
                </ul>
              </div>
            </div>
            <div className="mt-24 border-t border-zinc-100 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-[10px] text-zinc-400 tracking-widest uppercase">
                © 2026 FLORA BOUTIQUE. All rights reserved.
              </p>
              <div className="flex items-center gap-8">
                <span className="text-[10px] text-zinc-400 tracking-widest uppercase hover:text-rose-500 cursor-pointer transition-colors">Instagram</span>
                <span className="text-[10px] text-zinc-400 tracking-widest uppercase hover:text-rose-500 cursor-pointer transition-colors">Facebook</span>
                <span className="text-[10px] text-zinc-400 tracking-widest uppercase hover:text-rose-500 cursor-pointer transition-colors">Pinterest</span>
              </div>
            </div>
          </div>
        </footer>
      )}
      <Toast />
    </div>
  );
}
