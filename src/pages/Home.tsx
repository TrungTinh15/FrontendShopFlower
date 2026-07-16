import { useState, useEffect } from 'react';
import { ArrowRight, Heart, Shield, Truck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/api';
import { Product } from '../types';

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await productService.getProducts({ limit: 4, sort: 'top' });
        setFeaturedProducts(response?.products);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2070&auto=format&fit=crop"
            alt="Flower Background"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <span className="mb-4 block text-xs font-bold tracking-[0.3em] uppercase">
              Chào mừng đến với FLORA BOUTIQUE
            </span>
            <h1 className="mb-8 text-6xl font-serif font-light leading-tight md:text-8xl">
              Nơi Nghệ Thuật <br />
              <span className="italic">Nở Rộ</span>
            </h1>
            <p className="mb-12 max-w-lg text-lg text-zinc-100 font-serif italic">
              Chúng tôi không chỉ bán hoa, chúng tôi trao gửi những thông điệp yêu thương và sự tinh tế qua từng cánh hoa được chọn lọc kỹ lưỡng.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/products" className="flora-button-primary !px-12 !py-5">
                MUA NGAY
              </Link>
              <Link to="/categories" className="flex items-center gap-2 px-8 py-5 text-sm font-bold tracking-widest uppercase hover:text-rose-300 transition-colors">
                XEM BỘ SƯU TẬP <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-b border-zinc-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            {[
              { icon: Truck, title: "Giao Hàng Hỏa Tốc", desc: "Trong vòng 2 giờ tại nội thành" },
              { icon: Heart, title: "Hoa Tươi Mỗi Ngày", desc: "Nhập mới từ các trang trại uy tín" },
              { icon: Shield, title: "Bảo Hành 24H", desc: "Đổi trả nếu hoa không tươi" },
              { icon: Clock, title: "Hỗ Trợ 24/7", desc: "Tư vấn chọn hoa tận tình" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="rounded-full bg-rose-50 p-4 text-rose-500">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-zinc-900">{feature.title}</h3>
                <p className="text-xs text-zinc-400 font-serif italic">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-20 flex flex-col md:flex-row items-end justify-between gap-8">
            <div className="max-w-xl">
              <span className="mb-4 block text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">Sản phẩm nổi bật</span>
              <h2 className="text-5xl font-serif font-light text-zinc-900 leading-tight">
                Bộ Sưu Tập <br />
                <span className="italic">Mùa Xuân Này</span>
              </h2>
            </div>
            <Link to="/products" className="text-xs font-bold tracking-widest text-zinc-400 hover:text-rose-500 uppercase transition-colors border-b border-zinc-200 pb-2">
              XEM TẤT CẢ SẢN PHẨM
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="aspect-[3/4] rounded-3xl bg-zinc-100" />
                  <div className="h-4 w-2/3 rounded bg-zinc-100" />
                  <div className="h-4 w-1/3 rounded bg-zinc-100" />
                </div>
              ))
            ) : (
              featuredProducts?.map((product) => (
                <ProductCard key={product.id || product._id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-32 bg-[#FDFCFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1780&auto=format&fit=crop"
                alt="About Us"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem]" />
            </div>
            <div className="space-y-8">
              <span className="text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">Về chúng tôi</span>
              <h2 className="text-5xl font-serif font-light text-zinc-900 leading-tight">
                Hơn Cả Một <br />
                <span className="italic">Cửa Hàng Hoa</span>
              </h2>
              <p className="text-lg text-zinc-500 font-serif italic leading-relaxed">
                Tại FLORA, chúng tôi tin rằng mỗi bông hoa đều mang trong mình một linh hồn. Đội ngũ nghệ nhân của chúng tôi luôn tỉ mỉ trong từng chi tiết để tạo ra những tác phẩm nghệ thuật sống động nhất.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <p className="text-4xl font-serif text-zinc-900 mb-2">10k+</p>
                  <p className="text-xs font-bold tracking-widest text-zinc-400 uppercase">Khách hàng hài lòng</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-zinc-900 mb-2">50+</p>
                  <p className="text-xs font-bold tracking-widest text-zinc-400 uppercase">Nghệ nhân cắm hoa</p>
                </div>
              </div>
              <button className="flora-button-primary !px-12 !py-5">
                TÌM HIỂU THÊM
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[3rem] bg-zinc-900 px-8 py-24 text-center text-white">
            <div className="absolute inset-0 opacity-20">
              <img
                src="https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?q=80&w=1904&auto=format&fit=crop"
                alt="Newsletter Background"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="mb-8 text-5xl font-serif font-light">Nhận Ưu Đãi Đặc Biệt</h2>
              <p className="mb-12 text-zinc-400 font-serif italic">
                Đăng ký nhận bản tin để cập nhật những bộ sưu tập mới nhất và nhận mã giảm giá 10% cho đơn hàng đầu tiên.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Địa chỉ email của bạn"
                  className="h-14 flex-1 rounded-full border border-white/10 bg-white/5 px-8 text-sm outline-none focus:bg-white/10 focus:ring-2 focus:ring-rose-500/50 transition-all"
                />
                <button className="h-14 rounded-full bg-white px-12 text-sm font-bold tracking-widest text-zinc-900 uppercase hover:bg-rose-500 hover:text-white transition-all">
                  ĐĂNG KÝ
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
