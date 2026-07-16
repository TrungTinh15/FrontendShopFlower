import { useState, MouseEvent, useEffect } from 'react';
import {
  LayoutDashboard, Package, ShoppingBag, Users, LogOut,
  Tag, DollarSign, Edit, Trash2, Mail, Globe, RefreshCw, Ticket
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import {
  Menu, MenuItem, ListItemIcon, ListItemText
} from '@mui/material';
import { adminService, productService } from '../services/api';
import { formatPrice } from '../lib/utils';
import { toast } from 'react-hot-toast';

// Import Sub-components
import { StatsSection } from '../components/admin/StatsSection';
import { ProductsSection } from '../components/admin/ProductsSection';
import { OrdersSection } from '../components/admin/OrdersSection';
import { UsersSection } from '../components/admin/UsersSection';
import { CategoriesSection } from '../components/admin/CategoriesSection';
import { MessagesSection } from '../components/admin/MessagesSection';
import { ApiManagementSection } from '../components/admin/ApiManagementSection';
import { CouponsSection } from '../components/admin/CouponsSection'; // Component mới

export const AdminDashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  // --- DATA STATES ---
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [coupons, setCoupons] = useState<any[]>([]);

  const [activeTab, setActiveTab] = useState('stats');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  // --- UI STATES ---
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [menuType, setMenuType] = useState<string | null>(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // --- FETCH DATA FROM API ---
  const fetchData = async () => {
    try {
      setLoading(true);
      // Gọi tất cả API đồng thời để tối ưu hiệu suất
      const [pRes, oRes, uRes, catRes, mRes, cRes] = await Promise.all([
        productService.getProducts({ limit: 200 }),
        adminService.getOrders(),
        adminService.getUsers(),
        productService.getCategories(),
        adminService.getMessages(),
        adminService.getCoupons() // API lấy mã giảm giá
      ]);

      setProducts(pRes?.products || pRes || []);
      setOrders(oRes?.orders || oRes || []);
      setUsers(uRes?.users || uRes || []);
      setCategories(catRes || []);
      setMessages(mRes || []);
      setCoupons(cRes || []);
    } catch (error) {
      console.error("Lỗi đồng bộ dữ liệu:", error);
      toast.error("Không thể tải dữ liệu từ Server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleMenuOpen = (event: MouseEvent<HTMLButtonElement>, id: string, type: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
    setMenuType(type);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleDelete = async () => {
    if (!selectedId || !menuType) return;
    if (!window.confirm(`Bạn có chắc chắn muốn xóa ${menuType} này không?`)) return;

    try {
      if (menuType === 'user') await adminService.deleteUser(selectedId);
      if (menuType === 'product') await adminService.deleteProduct(selectedId);
      // Có thể thêm logic xóa coupon tại đây nếu không xử lý trong CouponsSection
      toast.success("Đã xóa thành công");
      fetchData();
    } catch (error) {
      toast.error("Lỗi khi thực hiện xóa");
    } finally {
      handleMenuClose();
    }
  };

  // --- RENDER CONTENT LOGIC ---
  const renderContent = () => {
    if (loading) return (
      <div className="flex h-96 flex-col items-center justify-center gap-4 text-zinc-400 italic">
        <RefreshCw className="h-10 w-10 animate-spin text-rose-500" />
        <p className="font-serif text-lg">Đang đồng bộ dữ liệu Flora...</p>
      </div>
    );

    switch (activeTab) {
      case 'stats':
        // Tính toán doanh thu từ đơn hàng đã thanh toán hoặc đã giao
        const totalRevenue = orders.reduce((sum, o) => {
          const isFinished = o.status === 'delivered' || o.paymentStatus === 'paid';
          if (isFinished) {
            return sum + (Number(o.finalPrice) || Number(o.totalPrice) || 0);
          }
          return sum;
        }, 0);

        const stats = [
          { label: 'Doanh thu', value: formatPrice(totalRevenue), icon: DollarSign, color: 'rose', change: 'Tổng thu' },
          { label: 'Đơn hàng', value: orders.length.toString(), icon: ShoppingBag, color: 'amber', change: 'Giao dịch' },
          { label: 'Khách hàng', value: users.length.toString(), icon: Users, color: 'teal', change: 'Thành viên' },
          { label: 'Sản phẩm', value: products.length.toString(), icon: Package, color: 'pink', change: 'Trong kho' },
        ];
        return <StatsSection stats={stats} orders={orders} />;

      case 'products':
        return <ProductsSection
          products={products}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          ITEMS_PER_PAGE={ITEMS_PER_PAGE}
          handleMenuOpen={handleMenuOpen}
        />;

      case 'orders':
        return <OrdersSection />;

      case 'users':
        return <UsersSection
          users={users}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          ITEMS_PER_PAGE={ITEMS_PER_PAGE}
          handleMenuOpen={handleMenuOpen}
          setIsUserModalOpen={setIsUserModalOpen}
          setEditingItem={setEditingItem}
        />;

      case 'categories':
        return <CategoriesSection categories={categories} fetchCategories={fetchData} />;

      case 'coupons':
        return <CouponsSection coupons={coupons} fetchCoupons={fetchData} />;

      case 'messages':
        return <MessagesSection messages={messages} />;

      case 'api':
        return <ApiManagementSection />;

      default:
        return <div className="p-20 text-center text-zinc-400 font-serif italic">Đang cập nhật dữ liệu...</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 z-40 h-full w-64 border-r border-zinc-100 bg-white p-6 shadow-sm">
        <Link to="/" className="mb-10 flex items-center gap-2 px-2 transition-transform hover:scale-105">
          <div className="h-10 w-10 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-200">
            <ShoppingBag size={20} />
          </div>
          <span className="font-serif text-2xl font-bold text-zinc-900">FLORA<span className="text-rose-500">.</span></span>
        </Link>

        <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-200px)] scrollbar-hide">
          {[
            { id: 'stats', label: 'Thống kê', icon: LayoutDashboard },
            { id: 'products', label: 'Sản phẩm', icon: Package },
            { id: 'orders', label: 'Đơn hàng', icon: ShoppingBag },
            { id: 'users', label: 'Người dùng', icon: Users },
            { id: 'categories', label: 'Danh mục', icon: Tag },
            { id: 'coupons', label: 'Mã giảm giá', icon: Ticket },
            // { id: 'messages', label: 'Tin nhắn', icon: Mail },
            // { id: 'api', label: 'Kết nối API', icon: Globe },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSearchQuery(''); setCurrentPage(1); }}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-all ${activeTab === item.id
                ? 'bg-zinc-900 text-white shadow-xl shadow-zinc-300 scale-[1.02]'
                : 'text-zinc-400 hover:bg-zinc-50 hover:text-rose-500'
                }`}
            >
              <item.icon size={16} /> {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={logout}
          className="absolute bottom-8 left-6 right-6 flex items-center gap-3 rounded-xl px-4 py-3 text-[10px] font-bold text-red-400 hover:bg-red-50 uppercase tracking-widest transition-all"
        >
          <LogOut size={16} /> Đăng xuất
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ml-64 flex-1 p-12">
        <header className="mb-12 flex items-center justify-between">
          <div className="animate-in slide-in-from-left duration-500">
            <h1 className="text-3xl font-serif text-zinc-900 capitalize">
              Quản trị {activeTab === 'stats' ? 'Hệ thống' : activeTab}
            </h1>
            <p className="text-sm text-zinc-400 font-serif italic mt-1">Hệ thống dữ liệu thời gian thực Flora</p>
          </div>

          <div className="flex items-center gap-4 bg-white p-2.5 pr-6 rounded-[2rem] border border-zinc-100 shadow-sm transition-hover hover:shadow-md">
            <div className="h-11 w-11 rounded-2xl bg-rose-500 flex items-center justify-center font-bold text-white shadow-md shadow-rose-200">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-zinc-900">{user?.name}</p>
              <p className="text-[9px] font-bold text-rose-500 tracking-widest uppercase">Admin Flora</p>
            </div>
          </div>
        </header>

        {/* Nội dung thay đổi dựa trên tab */}
        <div className="min-h-[60vh]">
          {renderContent()}
        </div>

        {/* GLOBAL MENU (Dùng chung cho các hành động Xóa/Sửa nhanh) */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: {
              borderRadius: '20px',
              mt: 1,
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
              border: '1px solid #f4f4f5'
            }
          }}
        >
          <MenuItem onClick={handleMenuClose} className="py-3 px-5">
            <ListItemIcon><Edit size={16} className="text-zinc-600" /></ListItemIcon>
            <ListItemText primary="Chỉnh sửa" primaryTypographyProps={{ fontSize: 13, fontWeight: 600, className: 'text-zinc-600' }} />
          </MenuItem>
          <MenuItem onClick={handleDelete} className="py-3 px-5 text-red-500">
            <ListItemIcon><Trash2 size={16} className="text-red-500" /></ListItemIcon>
            <ListItemText primary="Xóa vĩnh viễn" primaryTypographyProps={{ fontSize: 13, fontWeight: 600 }} />
          </MenuItem>
        </Menu>
      </main>
    </div>
  );
};