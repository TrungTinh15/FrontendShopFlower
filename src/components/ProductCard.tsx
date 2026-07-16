import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';

interface ProductCardProps {
  product: Product;
}

// Cấu hình URL Backend để ghép nối ảnh nếu lưu ở thư mục cục bộ (Local Uploads)
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCartStore();
  const { showToast } = useToastStore();

  // 1. Xử lý ID (MongoDB dùng _id)
  const productId = product._id || product.id;

  // 2. Xử lý hiển thị DANH MỤC (Sửa lỗi "Không xác định")
  // Kiểm tra lần lượt: categoryId.name -> category.name -> category (string) -> Mặc định
  const categoryDisplayName =
    (typeof product.categoryId === 'object' ? product.categoryId?.name : null) ||
    (typeof product.category === 'object' ? product.category?.name : null) ||
    (typeof product.category === 'string' ? product.category : null) ||
    "Hoa Tươi";

  // 3. Xử lý hiển thị ẢNH (Sửa lỗi ảnh trắng/lỗi link)
  let productImage = 'https://picsum.photos/seed/flower/400/500'; // Ảnh dự phòng

  const rawImage = product.images?.[0] || product.image; // Lấy ảnh đầu tiên hoặc trường image

  if (rawImage) {
    // Nếu là Object { url: "..." }
    if (typeof rawImage === 'object' && rawImage.url) {
      productImage = rawImage.url;
    }
    // Nếu là String (Link trực tiếp hoặc path)
    else if (typeof rawImage === 'string') {
      productImage = rawImage;
    }

    // Nếu ảnh là path cục bộ (ví dụ: /uploads/abc.jpg) -> Ghép nối với URL Backend
    if (productImage && !productImage.startsWith('http') && !productImage.startsWith('data:')) {
      const cleanPath = productImage.startsWith('/') ? productImage.substring(1) : productImage;
      productImage = `${BACKEND_URL}/${cleanPath}`;
    }
  }

  return (
    <div className="group relative flex flex-col bg-white rounded-[2rem] p-3 transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/5 border border-zinc-50">
      {/* Khu vực ảnh */}
      <Link
        to={`/products/${productId}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-[1.7rem] bg-[#FDFCFB]"
      >
        <img
          src={productImage}
          alt={product.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/flower/400/500';
          }}
          className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />

        {/* Badge trạng thái */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-zinc-800 shadow-sm uppercase tracking-widest">
            {product.status || 'Mới'}
          </span>
        </div>

        {/* Nút thêm vào giỏ hàng nhanh (Hover hiện lên) */}
        <button
          onClick={(e) => {
            e.preventDefault(); // Ngăn việc nhảy vào trang chi tiết khi bấm nút
            addItem(product, 1);
            showToast('Đã thêm vào giỏ hàng!', product.name);
          }}
          className="absolute bottom-6 right-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 rounded-full bg-zinc-900 p-4 text-white shadow-xl hover:bg-rose-500"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </Link>

      {/* Thông tin sản phẩm */}
      <div className="mt-6 space-y-3 px-3 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-500">
            {categoryDisplayName}
          </span>
          <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-900">
            <Star className="h-3.5 w-3.5 fill-[#E8A0BF] text-[#E8A0BF]" />
            <span>5.0</span>
          </div>
        </div>

        <Link to={`/products/${productId}`} className="block">
          <h3 className="text-xl font-serif font-light text-zinc-900 line-clamp-1 hover:text-rose-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-3">
          <p className="text-2xl font-bold text-zinc-900">
            {formatPrice(product.price)}
          </p>
          {product.discountPrice && (
            <p className="text-sm font-medium text-zinc-300 line-through">
              {formatPrice(product.discountPrice)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};