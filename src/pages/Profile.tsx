import { useState, useEffect, useCallback } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { User as UserIcon, MapPin, Package, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { orderService, productService } from '../services/api';
import { UserAddress, Order, Product } from '../types';
import { toast } from 'react-hot-toast';

// Sub-components
import { OrdersTab } from '../components/profile/OrdersTab';
import { FavoritesTab } from '../components/profile/FavoritesTab';
import { AddressesTab } from '../components/profile/AddressesTab';
import { SettingsTab } from '../components/profile/SettingsTab';
import { OrderDetailModal } from '../components/profile/OrderDetailModal';
import { AddressModal } from '../components/profile/AddressModal';

type ProfileTab = 'orders' | 'favorites' | 'addresses' | 'settings';

export function Profile() {
  const { user, logout, updateProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState<ProfileTab>('orders');
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [isLoadingFavorites, setIsLoadingFavorites] = useState(false);
  const [addresses, setAddresses] = useState<UserAddress[]>(user?.addresses || []);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<UserAddress | null>(null);

  const [settingsForm, setSettingsForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    password: ''
  });

  // Đồng bộ địa chỉ và thông tin khi user thay đổi (từ store)
  useEffect(() => {
    if (user) {
      setAddresses(user.addresses || []);
      setSettingsForm(prev => ({
        ...prev,
        name: user.name || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  // --- 1. LẤY DANH SÁCH ĐƠN HÀNG CÁ NHÂN ---
  const fetchOrders = useCallback(async () => {
    setIsLoadingOrders(true);
    console.log("Đang bắt đầu gọi API lấy đơn hàng..."); // Thêm log này
    try {
      // Gọi API /api/orders/my (Backend đã fix route này)
      const response: any = await orderService.getMyOrders();
      console.log("Dữ liệu đơn hàng nhận về:", response);

      // Xử lý dữ liệu trả về theo cấu trúc Backend
      const ordersData = response.orders || response.data || (Array.isArray(response) ? response : []);
      setOrders(ordersData);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      toast.error("Không thể tải danh sách đơn hàng");
    } finally {
      setIsLoadingOrders(false);
    }
  }, []);

  // --- 2. LẤY SẢN PHẨM YÊU THÍCH ---
  const fetchFavorites = useCallback(async () => {
    setIsLoadingFavorites(true);
    try {
      const response: any = await productService.getProducts({ limit: 4 });
      const favData = response.products || response.data || (Array.isArray(response) ? response : []);
      setFavorites(favData);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setIsLoadingFavorites(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'orders') fetchOrders();
    if (activeTab === 'favorites') fetchFavorites();
  }, [activeTab, fetchOrders, fetchFavorites]);

  if (!user) return null;

  // --- 3. CẬP NHẬT THÔNG TIN TÀI KHOẢN ---
  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updateData: any = { name: settingsForm.name, phone: settingsForm.phone };
      if (settingsForm.password) updateData.password = settingsForm.password;

      await updateProfile(updateData);
      toast.success('Đã cập nhật thông tin thành công!');
      setSettingsForm(prev => ({ ...prev, password: '' }));
    } catch (err) {
      toast.error('Lỗi khi cập nhật thông tin');
    }
  };

  // --- 4. QUẢN LÝ ĐỊA CHỈ ---
  const handleSaveAddress = async (formData: { type: string; address: string; isDefault: boolean }) => {
    try {
      let newAddresses = [...addresses];

      if (editingAddress) {
        // Cập nhật địa chỉ cũ
        newAddresses = newAddresses.map(addr =>
          (addr._id === editingAddress._id) ? { ...addr, ...formData } : addr
        );
      } else {
        // Thêm địa chỉ mới
        newAddresses.push({ ...formData, _id: Date.now().toString() } as any);
      }

      // Xử lý isDefault (Chỉ duy nhất 1 địa chỉ mặc định)
      if (formData.isDefault) {
        newAddresses = newAddresses.map(addr => ({
          ...addr,
          isDefault: (addr.address === formData.address && addr.type === formData.type)
        }));
      }

      await updateProfile({ addresses: newAddresses });
      toast.success(editingAddress ? 'Đã cập nhật địa chỉ' : 'Đã thêm địa chỉ mới');
      setIsAddressModalOpen(false);
    } catch (error) {
      toast.error('Lỗi khi lưu địa chỉ');
    }
  };

  const removeAddress = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) return;
    try {
      const newAddresses = addresses.filter(a => a._id !== id);
      await updateProfile({ addresses: newAddresses });
      toast.success('Đã xóa địa chỉ');
    } catch {
      toast.error('Không thể xóa địa chỉ');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <OrdersTab
            orders={orders}
            isLoading={isLoadingOrders}
            onViewDetail={async (order) => {
              try {
                const response: any = await orderService.getOrderById(order._id!);
                setSelectedOrder(response.order || response.data || response);
              } catch {
                setSelectedOrder(order);
              }
            }}
          />
        );
      case 'favorites':
        return <FavoritesTab favorites={favorites} isLoading={isLoadingFavorites} onRemove={(id) => setFavorites(f => f.filter(x => x._id !== id))} />;
      case 'addresses':
        return <AddressesTab addresses={addresses} onAdd={() => { setEditingAddress(null); setIsAddressModalOpen(true); }} onEdit={(addr) => { setEditingAddress(addr); setIsAddressModalOpen(true); }} onRemove={removeAddress} />;
      case 'settings':
        return <SettingsTab user={user} settingsForm={settingsForm} setSettingsForm={setSettingsForm} onUpdate={handleUpdateSettings} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      {/* Header Profile */}
      <div className="bg-white border-b border-zinc-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="h-32 w-32 rounded-[2.5rem] bg-rose-50 flex items-center justify-center border-4 border-white shadow-2xl overflow-hidden">
              <UserIcon className="h-14 w-14 text-rose-500" />
            </div>
            <div className="text-center md:text-left space-y-2">
              <h1 className="text-4xl font-serif text-zinc-900">{user.name}</h1>
              <p className="text-sm text-zinc-400 font-serif italic tracking-wide">{user.email}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-4">
                <span className="px-5 py-1.5 rounded-full bg-zinc-900 text-white text-[9px] font-bold tracking-[0.2em] uppercase">
                  {user.role === 'admin' ? 'Quản trị viên' : 'Thành viên Flora'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Menu */}
          <aside className="lg:col-span-4 space-y-3">
            {[
              { id: 'orders', icon: Package, label: 'Đơn hàng của tôi' },
              { id: 'favorites', icon: Heart, label: 'Sản phẩm yêu thích' },
              // { id: 'addresses', icon: MapPin, label: 'Địa chỉ giao hàng' },
              { id: 'settings', icon: Settings, label: 'Cài đặt tài khoản' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ProfileTab)}
                className={`w-full flex items-center justify-between p-6 rounded-[2rem] transition-all duration-300 ${activeTab === item.id ? 'bg-zinc-900 text-white shadow-2xl scale-[1.02]' : 'bg-white text-zinc-500 hover:bg-zinc-50 border border-zinc-100'}`}
              >
                <div className="flex items-center gap-4">
                  <item.icon className="h-5 w-5" />
                  <span className="text-[11px] font-bold tracking-[0.15em] uppercase">{item.label}</span>
                </div>
                <ChevronRight className={`h-4 w-4 transition-transform ${activeTab === item.id ? 'translate-x-1' : 'opacity-30'}`} />
              </button>
            ))}

            <button onClick={logout} className="w-full flex items-center gap-4 p-6 rounded-[2rem] bg-rose-50 text-rose-500 hover:bg-rose-100 transition-all mt-8 border border-rose-100 uppercase text-[11px] font-bold tracking-widest">
              <LogOut className="h-5 w-5" /> Đăng xuất hệ thống
            </button>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {renderContent()}
              </div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
        )}
        {isAddressModalOpen && (
          <AddressModal
            onClose={() => setIsAddressModalOpen(false)}
            initialData={editingAddress ? { type: editingAddress.type, address: editingAddress.address, isDefault: editingAddress.isDefault } : undefined}
            onSave={handleSaveAddress}
          />
        )}
      </AnimatePresence>
    </div>
  );
}