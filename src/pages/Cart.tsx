import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag, ChevronLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function Cart() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, fetchCart } = useCartStore();
  const navigate = useNavigate();
  console.log('Cart items:', items, fetchCart);
  // Gọi fetchCart khi vào trang để đảm bảo dữ liệu mới nhất từ server
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 rounded-full bg-rose-50 flex items-center justify-center mb-8">
          <ShoppingBag className="h-10 w-10 text-rose-500" />
        </div>
        <h2 className="text-3xl font-serif font-light text-zinc-900 mb-4">Giỏ hàng của bạn đang trống</h2>
        <p className="text-zinc-400 font-serif italic mb-12 max-w-md">
          Có vẻ như bạn chưa chọn được bó hoa nào ưng ý. Hãy khám phá bộ sưu tập của chúng tôi nhé!
        </p>
        <Link to="/products" className="flora-button-primary !px-12 !py-5">
          KHÁM PHÁ CỬA HÀNG
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-16">
          <h1 className="text-5xl font-serif font-light text-zinc-900">Giỏ Hàng <span className="italic">Của Bạn</span></h1>
          <Link to="/products" className="flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400 hover:text-rose-500 uppercase transition-colors">
            <ChevronLeft className="h-4 w-4" /> TIẾP TỤC MUA SẮM
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Danh sách sản phẩm trong giỏ */}
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {items.map((item) => {
                // Backend trả về productId là một object sau khi populate
                const product = item.productId;
                const pId = product?._id || '';

                return (
                  <motion.div
                    key={item._id || pId}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex flex-col sm:flex-row items-center gap-8 bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm"
                  >
                    {/* Hình ảnh sản phẩm */}
                    <Link to={`/products/${pId}`} className="relative aspect-square w-32 overflow-hidden rounded-2xl bg-zinc-50 shrink-0">
                      <img
                        src={product?.images?.[0] || product?.image || 'https://via.placeholder.com/150'}
                        alt={product?.name}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </Link>

                    {/* Thông tin sản phẩm */}
                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <p className="text-[10px] font-bold tracking-widest text-rose-500 uppercase">
                        {product?.category || 'Hoa Tươi'}
                      </p>
                      <Link to={`/products/${pId}`}>
                        <h3 className="text-xl font-serif text-zinc-900 hover:text-rose-500 transition-colors">
                          {product?.name || 'Sản phẩm không tên'}
                        </h3>
                      </Link>
                      <p className="text-sm text-zinc-400 font-serif italic line-clamp-1">
                        {product?.description}
                      </p>
                    </div>

                    {/* Điều khiển số lượng và giá */}
                    <div className="flex items-center gap-8">
                      <div className="flex items-center h-12 rounded-full border border-zinc-100 px-4 gap-4">
                        <button
                          onClick={() => updateQuantity(pId, Math.max(1, item.quantity - 1))}
                          className="text-zinc-400 hover:text-zinc-900 transition-colors p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-zinc-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(pId, item.quantity + 1)}
                          className="text-zinc-400 hover:text-zinc-900 transition-colors p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right min-w-[120px]">
                        <p className="text-lg font-bold text-zinc-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase">
                          {formatPrice(item.price)} / bó
                        </p>
                      </div>

                      <button
                        onClick={() => removeItem(pId)}
                        className="p-3 rounded-full hover:bg-red-50 text-zinc-300 hover:text-red-500 transition-all"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Cột Tổng kết đơn hàng */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-zinc-900 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-zinc-200 space-y-8">
              <h2 className="text-2xl font-serif">Tổng đơn hàng</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Tạm tính ({totalItems()} sản phẩm)</span>
                  <span className="text-white font-bold">{formatPrice(totalPrice())}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Phí vận chuyển</span>
                  <span className="text-emerald-400 font-bold">Miễn phí</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between text-xl">
                  <span className="font-serif">Tổng cộng</span>
                  <span className="font-bold text-rose-500">{formatPrice(totalPrice())}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full h-16 rounded-full bg-white text-zinc-900 text-sm font-bold tracking-widest uppercase hover:bg-rose-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
                >
                  THANH TOÁN NGAY <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-[10px] text-center text-zinc-500 tracking-widest uppercase">
                  Thanh toán an toàn qua thẻ hoặc COD
                </p>
              </div>

              <div className="pt-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag className="h-5 w-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider">Giao hàng hỏa tốc</p>
                    <p className="text-[10px] text-zinc-500 font-serif italic">Nhận hoa trong 2 giờ tới</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}