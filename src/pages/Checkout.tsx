import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { formatPrice } from '../lib/utils';
import { MapPin, CreditCard, ChevronRight, ArrowLeft, CheckCircle2, AlertCircle, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { orderService } from '../services/api';

export function Checkout() {
  const { items, fetchCart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false); // Hiện Modal QR
  const [currentOrder, setCurrentOrder] = useState<any>(null);    // Lưu order vừa tạo
  const [error, setError] = useState<string | null>(null);

  // Thông tin Ngân hàng của bạn
  const MY_BANK = {
    ID: "vcb", // Vietcombank
    ACCOUNT_NO: "123456789", // Thay bằng STK thật
    ACCOUNT_NAME: "NGUYEN VAN A" // Thay bằng tên thật (không dấu)
  };

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    detail: '',
    ward: '',
    district: '',
    province: '',
    note: '',
    paymentMethod: 'cod'
  });

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const totalAmount = useMemo(() => {
    return items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [items]);

  const handleNext = () => {
    if (!formData.name || !formData.phone || !formData.detail || !formData.ward || !formData.district || !formData.province) {
      setError('Vui lòng điền đầy đủ thông tin giao hàng chi tiết.');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    try {
      const mappedOrderItems = items.map(item => ({
        productId: item.productId?._id || item.productId,
        quantity: Number(item.quantity),
        price: Number(item.price)
      }));

      const orderData = {
        orderItems: mappedOrderItems,
        shippingAddress: {
          fullName: formData.name,
          phone: formData.phone,
          detail: formData.detail,
          ward: formData.ward,
          district: formData.district,
          province: formData.province
        },
        paymentMethod: formData.paymentMethod,
        itemsPrice: Number(totalAmount),
        shippingPrice: 0,
        discountPrice: 0,
        totalPrice: Number(totalAmount),
        note: formData.note,
        message: formData.note,
        deliveryTime: new Date().toISOString(),
        couponCode: ""
      };

      const response: any = await orderService.createOrder(orderData);

      if (response._id || response.success) {
        setCurrentOrder(response); // Lưu lại thông tin đơn hàng

        if (formData.paymentMethod === 'cod') {
          // Nếu COD thì xong luôn
          setIsSuccess(true);
          clearCart();
          localStorage.removeItem('cart-storage');
        } else {
          // Nếu Bank/Momo thì hiện Modal QR
          setShowPaymentModal(true);
        }
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Lỗi đặt hàng";
      setError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const getImageUrl = (product: any) => {
    const fallback = 'https://images.unsplash.com/photo-1522673607200-1648832cee98?w=200';
    if (!product) return fallback;
    const path = Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : (product.image || "");
    if (!path || typeof path !== 'string') return fallback;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path.startsWith('/') ? '' : '/'}${path}`;
  };

  // MÀN HÌNH THÀNH CÔNG (FULL SCREEN)
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-4 pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-xl border border-rose-50">
          <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-6" />
          <h2 className="text-2xl font-serif text-zinc-900 mb-3">Đặt hàng thành công!</h2>
          <p className="text-sm text-zinc-400 font-serif italic mb-8">Flora sẽ sớm giao những bông hoa tươi thắm nhất đến bạn.</p>
          <button onClick={() => navigate('/profile')} className="w-full h-14 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-rose-500 transition-all">XEM ĐƠN HÀNG</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32 pt-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => navigate(-1)} className="h-10 w-10 rounded-full border border-zinc-100 flex items-center justify-center text-zinc-400"><ArrowLeft className="h-4 w-4" /></button>
          <h1 className="text-3xl font-serif text-zinc-900">Thanh toán</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* CỘT TRÁI: THÔNG TIN GIAO HÀNG */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Họ tên người nhận *" />
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Số điện thoại *" />
                  </div>
                  <input type="text" value={formData.detail} onChange={(e) => setFormData({ ...formData, detail: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Số nhà, tên đường (Địa chỉ chi tiết) *" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" value={formData.ward} onChange={(e) => setFormData({ ...formData, ward: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Phường / Xã *" />
                    <input type="text" value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Quận / Huyện *" />
                    <input type="text" value={formData.province} onChange={(e) => setFormData({ ...formData, province: e.target.value })} className="w-full h-12 rounded-full border border-zinc-100 px-6 text-sm outline-none focus:border-rose-500" placeholder="Tỉnh / Thành phố *" />
                  </div>
                  <textarea value={formData.note} onChange={(e) => setFormData({ ...formData, note: e.target.value })} className="w-full h-24 rounded-3xl border border-zinc-100 p-6 text-sm outline-none focus:border-rose-500 resize-none" placeholder="Ghi chú đơn hàng..." />
                  {error && <div className="text-rose-500 text-[10px] font-bold uppercase flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</div>}
                  <button onClick={handleNext} className="w-full h-14 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-rose-500 transition-all">TIẾP THEO</button>
                </motion.div>
              ) : (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="space-y-3">
                    <button onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })} className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${formData.paymentMethod === 'cod' ? 'border-rose-500 bg-rose-50/30' : 'border-zinc-100 hover:bg-zinc-50'}`}>
                      <span className="text-sm font-medium">Thanh toán khi nhận hàng (COD)</span>
                      <div className={`h-4 w-4 rounded-full border-2 ${formData.paymentMethod === 'cod' ? 'border-rose-500 bg-rose-500' : 'border-zinc-200'}`} />
                    </button>
                    <button onClick={() => setFormData({ ...formData, paymentMethod: 'bank' })} className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${formData.paymentMethod === 'bank' ? 'border-rose-500 bg-rose-50/30' : 'border-zinc-100 hover:bg-zinc-50'}`}>
                      <span className="text-sm font-medium">Chuyển khoản ngân hàng (VietQR)</span>
                      <div className={`h-4 w-4 rounded-full border-2 ${formData.paymentMethod === 'bank' ? 'border-rose-500 bg-rose-500' : 'border-zinc-200'}`} />
                    </button>
                  </div>
                  {error && <div className="text-rose-500 text-[10px] font-bold uppercase flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</div>}
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="flex-1 h-14 rounded-full border border-zinc-100 text-zinc-400 text-[10px] font-bold uppercase">QUAY LẠI</button>
                    <button onClick={handleSubmit} disabled={isProcessing} className="flex-[2] h-14 rounded-full bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-rose-500 disabled:opacity-50">
                      {isProcessing ? 'ĐANG XỬ LÝ...' : 'XÁC NHẬN ĐẶT HÀNG'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CỘT PHẢI: TÓM TẮT ĐƠN HÀNG */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[2rem] p-8 border border-zinc-100 sticky top-32 shadow-sm">
              <h2 className="text-lg font-serif mb-6">Đơn hàng của bạn</h2>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => {
                  const product = item.productId || item.product;
                  return (
                    <div key={product?._id || item._id} className="flex gap-4 items-center">
                      <img src={getImageUrl(product)} alt="" className="h-14 w-14 rounded-xl object-cover bg-zinc-50" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-zinc-800 truncate uppercase">{product?.name || "Sản phẩm"}</h4>
                        <p className="text-[10px] text-zinc-400 mt-0.5">SL: {item.quantity}</p>
                      </div>
                      <p className="text-xs font-bold text-zinc-900">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 pt-6 border-t border-zinc-50 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400 italic">Tổng tiền hàng</span>
                  <span className="font-bold">{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-lg pt-4 border-t border-zinc-50 font-serif">
                  <span>Tổng thanh toán</span>
                  <span className="font-bold text-rose-500">{formatPrice(totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL THANH TOÁN QR (HIỆN KHI CHỌN BANK) */}
      <AnimatePresence>
        {showPaymentModal && currentOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-white rounded-[2.5rem] max-w-md w-full p-8 text-center shadow-2xl relative"
            >
              <button
                onClick={() => setShowPaymentModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-zinc-100 transition-colors"
              >
                <X className="h-5 w-5 text-zinc-400" />
              </button>

              <h3 className="text-xl font-serif mb-1">Thanh toán chuyển khoản</h3>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-6">Mã đơn: {currentOrder.code}</p>

              <div className="bg-zinc-50 p-6 rounded-[2rem] mb-6 border border-zinc-100">
                {/* VietQR API: Tự động điền STK, Số tiền và Nội dung */}
                <img
                  src={`https://img.vietqr.io/image/${MY_BANK.ID}-${MY_BANK.ACCOUNT_NO}-compact2.jpg?amount=${currentOrder.finalPrice}&addInfo=${currentOrder.code}&accountName=${encodeURIComponent(MY_BANK.ACCOUNT_NAME)}`}
                  alt="VietQR"
                  className="mx-auto w-64 h-64 rounded-2xl shadow-sm border border-white"
                />

                <div className="mt-6 text-left text-[11px] space-y-2 text-zinc-600 px-2">
                  <div className="flex justify-between">
                    <span>Chủ tài khoản:</span>
                    <span className="font-bold text-zinc-900">{MY_BANK.ACCOUNT_NAME}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Số tiền:</span>
                    <span className="font-bold text-rose-500">{formatPrice(currentOrder.finalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nội dung:</span>
                    <span className="font-mono font-bold text-zinc-900">{currentOrder.code}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    setIsSuccess(true);
                    clearCart();
                    localStorage.removeItem('cart-storage');
                  }}
                  className="w-full h-14 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-emerald-600 transition-all shadow-lg shadow-zinc-200"
                >
                  TÔI ĐÃ THANH TOÁN XONG
                </button>
                <p className="text-[10px] text-zinc-400 italic">Hệ thống sẽ kiểm tra và xác nhận đơn hàng của bạn.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}