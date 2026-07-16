import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, X, Upload, Save, Image as ImageIcon } from 'lucide-react';
// Import services từ file api.ts của bạn
import { adminService, productService } from '../services/api';
import { useToastStore } from '../store/useToastStore';

export function AddProduct() {
  const navigate = useNavigate();
  const { showToast } = useToastStore();

  // States
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '', // Lưu ID của danh mục
    status: 'Còn hàng',
    isFeatured: false
  });

  // 1. Lấy danh sách Phân loại từ Server khi vào trang
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await productService.getCategories();
        // Dựa trên interceptor trả về response.data
        if (res.success) {
          setCategories(res.data || []);
        } else if (Array.isArray(res)) {
          setCategories(res);
        }
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
        showToast('Lỗi', 'Không thể tải danh sách danh mục hoa');
      }
    };
    fetchCategories();
  }, []);

  // 2. Xử lý thêm ảnh từ URL
  const handleAddImage = () => {
    if (!imageUrl) return;
    if (images.includes(imageUrl)) {
      showToast('Thông báo', 'Link ảnh này đã có trong danh sách');
      return;
    }
    setImages([...images, imageUrl]);
    setImageUrl('');
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // 3. Xử lý gửi Form (Add Product)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (images.length === 0) {
      showToast('Lỗi', 'Vui lòng thêm ít nhất một hình ảnh sản phẩm');
      return;
    }

    setIsLoading(true);
    try {
      // CHỈNH SỬA ĐOẠN NÀY ĐỂ KHỚP VỚI BACKEND
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        // Chuyển mảng string ["url1", "url2"] thành mảng object [{ url: "url1" }, { url: "url2" }]
        // Lưu ý: Nếu backend của bạn dùng tên field khác (ví dụ 'src' thay vì 'url') thì hãy đổi tên lại
        images: images.map(imgStr => ({
          url: imgStr
        })),
        image: images[0], // Giữ nguyên nếu backend nhận string cho ảnh đại diện chính
      };

      const res = await adminService.createProduct(payload);

      if (res.success || res._id) {
        showToast('Thành công', 'Đã thêm sản phẩm mới');
        navigate('/admin');
      } else {
        console.error("API error:", res);
        showToast('Thất bại', res.message || 'Có lỗi xảy ra');
      }
    } catch (error: any) {
      console.error("Submit error:", error);
      let errorMsg = 'Lỗi validation dữ liệu';

      // Kiểm tra nếu lỗi trùng slug từ MongoDB
      if (error.message?.includes('E11000') || error.response?.data?.message?.includes('duplicate')) {
        errorMsg = 'Tên sản phẩm này đã tồn tại (trùng slug), vui lòng đổi tên khác!';
      }

      showToast('Lỗi hệ thống', errorMsg);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      {/* Header */}
      <div className="bg-white border-b border-zinc-100 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/admin" className="h-12 w-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-serif text-zinc-900">Thêm sản phẩm mới</h1>
              <p className="text-sm text-zinc-400 font-serif italic">Điền thông tin để tạo sản phẩm hoa tươi mới</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-16">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* CỘT TRÁI: THÔNG TIN CHÍNH */}
          <div className="lg:col-span-8 space-y-12">

            {/* 1. Thông tin cơ bản */}
            <section className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8">
              <h2 className="text-xl font-serif text-zinc-900">Thông tin cơ bản</h2>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Tên sản phẩm</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ví dụ: Bó Hoa Hồng Juliet Classy"
                    className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Mô tả sản phẩm</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Nhập mô tả chi tiết về sản phẩm..."
                    className="w-full h-48 rounded-[2.5rem] bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 p-8 text-sm outline-none transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Giá bán (VND)</label>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="0"
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Số lượng kho</label>
                    <input
                      type="number"
                      required
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      placeholder="0"
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Hình ảnh */}
            <section className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8">
              <h2 className="text-xl font-serif text-zinc-900">Hình ảnh</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Dán link ảnh (https://...)"
                    className="flex-1 h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="h-14 w-14 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-rose-500 transition-all"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {images.map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-100 group">
                      <img src={img} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-2 right-2 h-6 w-6 rounded-full bg-white/90 backdrop-blur-sm text-rose-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {images.length === 0 && (
                    <div className="aspect-square rounded-2xl border-2 border-dashed border-zinc-100 flex flex-col items-center justify-center text-zinc-300 gap-2">
                      <ImageIcon className="h-6 w-6" />
                      <span className="text-[10px] font-bold tracking-widest uppercase">Chưa có ảnh</span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* CỘT PHẢI: SIDEBAR PHÂN LOẠI */}
          <div className="lg:col-span-4 space-y-8">

            <section className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8">
              <h2 className="text-xl font-serif text-zinc-900">Phân loại</h2>

              <div className="space-y-6">
                {/* Dropdown danh mục hoa */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Danh mục</label>
                  <div className="relative">
                    <select
                      required
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Chọn danh mục</option>
                      {categories.map(cat => (
                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                      ))}
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Plus className="h-4 w-4 text-zinc-400 rotate-45" />
                    </div>
                  </div>
                </div>

                {/* Switch Nổi bật */}
                <div className="flex items-center justify-between p-6 rounded-3xl bg-zinc-50 border border-transparent hover:border-rose-100 transition-all">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-900">Sản phẩm nổi bật</p>
                    <p className="text-[10px] text-zinc-400 font-serif italic">Hiện ở trang chủ</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isFeatured: !formData.isFeatured })}
                    className={`h-6 w-12 rounded-full transition-all relative ${formData.isFeatured ? 'bg-rose-500' : 'bg-zinc-200'}`}
                  >
                    <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${formData.isFeatured ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            </section>

            {/* Nút Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-16 rounded-full bg-zinc-900 text-white text-sm font-bold tracking-widest uppercase hover:bg-rose-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-zinc-900/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ĐANG LƯU...
                </>
              ) : (
                <>
                  LƯU SẢN PHẨM
                  <Save className="h-5 w-5" />
                </>
              )}
            </button>

            <p className="text-[10px] text-center text-zinc-400 font-serif italic px-6">
              Vui lòng kiểm tra kỹ thông tin trước khi lưu. Sản phẩm sẽ được hiển thị ngay lập tức trên cửa hàng.
            </p>
          </div>

        </form>
      </div>
    </div>
  );
}