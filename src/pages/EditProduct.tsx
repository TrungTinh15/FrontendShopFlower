import { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, X, Upload, Save } from 'lucide-react';
// Thay thế mockData bằng api services
import { productService, adminService } from '../services/api';

export function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  // State cho sản phẩm và form
  const [images, setImages] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    isFeatured: false
  });

  // 1. Lấy dữ liệu sản phẩm và danh mục từ API khi load trang
  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        setLoading(true);
        // Gọi đồng thời cả sản phẩm và danh mục
        const [productRes, categoriesRes] = await Promise.all([
          productService.getById(id),
          productService.getCategories()
        ]);

        const product = productRes.data || productRes;
        const cats = categoriesRes.categories || categoriesRes.data || (Array.isArray(categoriesRes) ? categoriesRes : []);

        // Đổ dữ liệu vào form
        if (product) {
          setFormData({
            name: product.name || '',
            description: product.description || '',
            price: product.price?.toString() || '',
            category: product.category || product.categoryId || '',
            stock: product.stock?.toString() || '0',
            isFeatured: product.isFeatured || false
          });
          setImages(product.images || []);
        }
        setCategories(cats);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddImage = () => {
    if (imageUrl && !images.includes(imageUrl)) {
      setImages([...images, imageUrl]);
      setImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // 2. Hàm lưu sản phẩm qua API adminService
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setIsSaving(true);
    try {
      const updatedData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images: images
      };

      await adminService.updateProduct(id, updatedData);
      alert("Cập nhật sản phẩm thành công!");
      navigate('/admin');
    } catch (error) {
      console.error("Lỗi khi lưu sản phẩm:", error);
      alert("Không thể cập nhật sản phẩm. Vui lòng thử lại.");
    } finally {
      setIsSaving(false);
    }
  };

  // Màn hình Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-rose-500"></div>
      </div>
    );
  }

  // Màn hình không tìm thấy (nếu loading xong mà không có dữ liệu)
  if (!formData.name && !loading) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center justify-center py-32">
        <h2 className="text-2xl font-serif mb-4 text-zinc-900">Không tìm thấy sản phẩm</h2>
        <p className="mb-8 text-zinc-400 italic">Sản phẩm này không tồn tại hoặc đã bị xóa.</p>
        <Link to="/admin" className="flora-button-primary !px-8">QUAY LẠI QUẢN TRỊ</Link>
      </div>
    );
  }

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
              <h1 className="text-3xl font-serif text-zinc-900">Chỉnh sửa sản phẩm</h1>
              <p className="text-sm text-zinc-400 font-serif italic">Cập nhật thông tin thực tế cho ID: {id}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-16">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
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
                    placeholder="Ví dụ: Bó Hoa Hồng Tình Yêu"
                    className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Mô tả chi tiết</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Mô tả về loại hoa, ý nghĩa, kích thước..."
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
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8">
              <h2 className="text-xl font-serif text-zinc-900">Hình ảnh sản phẩm</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Dán link hình ảnh tại đây..."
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
                      <img src={img} alt="" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-2 right-2 h-6 w-6 rounded-full bg-white/90 backdrop-blur-sm text-rose-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <section className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8">
              <h2 className="text-xl font-serif text-zinc-900">Phân loại</h2>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Danh mục</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all appearance-none"
                  >
                    <option value="">Chọn danh mục</option>
                    {categories.map((cat: any) => (
                      <option key={cat._id || cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between p-6 rounded-3xl bg-zinc-50">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-900">Nổi bật</p>
                    <p className="text-[10px] text-zinc-400 font-serif italic">Hiển thị tại trang chủ</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isFeatured: !formData.isFeatured })}
                    className={`h-6 w-12 rounded-full transition-all relative ${formData.isFeatured ? 'bg-rose-500' : 'bg-zinc-200'}`}
                  >
                    <div className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${formData.isFeatured ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full h-16 rounded-full bg-zinc-900 text-white text-sm font-bold tracking-widest uppercase hover:bg-rose-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-zinc-900/10 disabled:opacity-50"
            >
              {isSaving ? 'ĐANG LƯU...' : 'CẬP NHẬT SẢN PHẨM'}
              <Save className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}