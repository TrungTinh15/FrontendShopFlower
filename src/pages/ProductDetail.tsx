import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ChevronRight, Truck, Shield, Clock, Minus, Plus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { formatPrice } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';
import { productService, reviewService } from '../services/api';
import { Product } from '../types';

// Lưu ý: Kiểm tra cổng port của Backend (5000 hay 3001) để khớp với .env
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function ProductDetail() {
  const { id } = useParams();
  const { addItem, fetchCart } = useCartStore(); // Lấy thêm fetchCart để đồng bộ
  const { showToast } = useToastStore();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductData = async () => {
      if (!id || id === 'undefined') return;
      try {
        setLoading(true);
        const [productRes, reviewsRes] = await Promise.all([
          productService.getById(id),
          reviewService.getByProduct(id).catch(() => ({ data: [] }))
        ]);

        // Trích xuất dữ liệu an toàn
        const productData = productRes?.data?.product || productRes?.data || productRes;

        if (productData) {
          setProduct(productData);
          setQuantity(1); // Reset số lượng khi đổi sản phẩm
          setActiveImage(0); // Reset ảnh khi đổi sản phẩm

          // Lấy sản phẩm liên quan dựa trên category
          const categoryId = productData.categoryId?._id || productData.categoryId;
          if (categoryId) {
            const relatedRes = await productService.getProducts({
              category: categoryId, // Đổi categoryId thành category tùy theo API của bạn
              limit: 5
            });
            const relatedData = relatedRes?.products || relatedRes?.data || (Array.isArray(relatedRes) ? relatedRes : []);
            // Lọc bỏ sản phẩm hiện tại ra khỏi danh sách liên quan
            setRelatedProducts(relatedData.filter((p: any) => (p._id || p.id) !== (productData._id || productData.id)));
          }
        }
      } catch (error) {
        console.error("Lỗi tải chi tiết sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    window.scrollTo(0, 0); // Cuộn lên đầu trang khi chuyển SP
  }, [id]);

  const handleAddToCart = async () => {
    if (product) {
      try {
        await addItem(product, quantity);
        // Sau khi thêm, giỏ hàng sẽ tự gọi fetchCart bên trong Store
        showToast('Thành công', `Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
      } catch (error) {
        showToast('Lỗi', 'Không thể thêm vào giỏ hàng');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFCFB]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-rose-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-32 bg-[#FDFCFB]">
        <h2 className="text-2xl font-serif mb-6 text-zinc-900">Sản phẩm không tồn tại</h2>
        <Link to="/products" className="bg-zinc-900 text-white px-10 py-4 rounded-full font-bold text-xs tracking-widest hover:bg-rose-500 transition-all">
          QUAY LẠI CỬA HÀNG
        </Link>
      </div>
    );
  }

  // Xử lý ảnh hiển thị
  const getImages = () => {
    const list = product.images && product.images.length > 0 ? product.images : [product.image];
    return list.map(img => {
      const url = typeof img === 'object' ? img.url : img;
      if (!url) return 'https://via.placeholder.com/800x1000';
      if (url.startsWith('http')) return url;
      return `${BACKEND_URL}/${url.replace(/^\//, '')}`;
    });
  };

  const images = getImages();
  const categoryName = typeof product.categoryId === 'object' ? product.categoryId?.name : (product.category || 'Bộ sưu tập');

  return (
    <div className="bg-[#FDFCFB] pb-32">
      {/* Breadcrumbs */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
        <Link to="/" className="hover:text-rose-500">Trang chủ</Link>
        <ChevronRight className="inline h-3 w-3 mx-2" />
        <Link to="/products" className="hover:text-rose-500">Cửa hàng</Link>
        <ChevronRight className="inline h-3 w-3 mx-2" />
        <span className="text-zinc-900">{product.name}</span>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Gallery - Bên trái (7 cột) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-white border border-zinc-100 shadow-sm">
              <img src={images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === i ? 'border-rose-500 scale-95' : 'border-transparent opacity-50 hover:opacity-100'}`}
                >
                  <img src={img} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info - Bên phải (5 cột) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-10">
            <div>
              <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-4">{categoryName}</p>
              <h1 className="text-5xl font-serif text-zinc-900 mb-6 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <p className="text-4xl font-bold text-zinc-900">{formatPrice(product.price)}</p>
                {product.oldPrice && (
                  <p className="text-xl text-zinc-300 line-through font-light">{formatPrice(product.oldPrice)}</p>
                )}
              </div>
            </div>

            <p className="text-lg text-zinc-500 font-serif italic leading-relaxed border-l-2 border-rose-100 pl-6">
              {product.description}
            </p>

            <div className="space-y-8 pt-8 border-t border-zinc-100">
              <div className="flex items-center gap-6">
                <div className="flex items-center h-16 rounded-full border border-zinc-200 px-8 gap-8 bg-white">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-zinc-400 hover:text-rose-500 transition-colors"><Minus size={16} /></button>
                  <span className="font-bold w-4 text-center text-zinc-900">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="text-zinc-400 hover:text-rose-500 transition-colors"><Plus size={16} /></button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-zinc-900 text-white h-16 rounded-full font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-rose-500 transition-all shadow-xl shadow-zinc-200 active:scale-95"
                >
                  <ShoppingCart size={18} /> THÊM VÀO GIỎ HÀNG
                </button>

                <button className="h-16 w-16 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-rose-500 hover:border-rose-100 transition-all bg-white">
                  <Heart size={20} />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { icon: Truck, label: 'Giao hỏa tốc' },
                  { icon: Shield, label: 'Bảo hành 24h' },
                  { icon: Clock, label: 'Hỗ trợ 24/7' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 p-4 rounded-3xl bg-white border border-zinc-50">
                    <item.icon size={16} className="text-rose-500" />
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-4xl font-serif text-zinc-900">Sản phẩm <span className="italic text-rose-500">liên quan</span></h2>
                <p className="text-zinc-400 font-serif italic mt-2">Có thể bạn cũng sẽ yêu thích những mẫu hoa này</p>
              </div>
              <Link to="/products" className="text-[10px] font-bold text-zinc-900 border-b-2 border-rose-500 pb-1 uppercase tracking-widest">Xem tất cả</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {relatedProducts.map(p => (
                <ProductCard key={p._id || p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}