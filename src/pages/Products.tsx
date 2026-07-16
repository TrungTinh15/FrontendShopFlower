import { useState, useEffect, useMemo } from 'react';
import { Search, ChevronDown, LayoutGrid, List, ChevronLeft, ChevronRight, X, Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';
import { useToastStore } from '../store/useToastStore';
import { productService } from '../services/api';
import { Product, Category } from '../types';

const ITEMS_PER_PAGE = 9;

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToastStore();

  const searchQuery = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'newest';
  const selectedCategory = searchParams.get('category') || 'All';
  const currentPage = parseInt(searchParams.get('page') || '1');

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 1. Tải danh mục
  useEffect(() => {
    productService.getCategories().then(res => {
      setCategories(Array.isArray(res) ? res : (res.data || []));
    });
  }, []);

  // 2. Tải sản phẩm (Lấy hết hoặc lấy theo trang)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Gửi tham số "bao vây": Gửi cả category lẫn categoryId
        const params: any = {
          page: currentPage,
          limit: 100, // Lấy nhiều một chút để hỗ trợ lọc frontend nếu backend lỗi
          sort: sortBy,
          search: searchQuery,
          keyword: searchQuery,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          categoryId: selectedCategory !== 'All' ? selectedCategory : undefined,
        };

        const response = await productService.getProducts(params);
        setProducts(response.products || response.data || response || []);
      } catch (error) {
        showToast("Lỗi", "Không thể tải sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, sortBy, searchQuery, selectedCategory]);

  // 3. 🛡️ CƠ CHẾ PHÒNG HỜ: TỰ LỌC Ở FRONTEND (Nếu Backend trả về sai)
  const displayProducts = useMemo(() => {
    let result = [...products];

    // Tự lọc theo Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => {
        const pCatId = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
        return pCatId === selectedCategory || p.category === selectedCategory;
      });
    }

    // Tự lọc theo Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }

    // Tự sắp xếp
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') result.reverse();

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  // Tính toán phân trang dựa trên danh sách đã lọc
  const totalPages = Math.ceil(displayProducts.length / ITEMS_PER_PAGE) || 1;
  const currentItems = displayProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const updateURL = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'All') newParams.set(key, value);
    else newParams.delete(key);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      <div className="bg-white border-b border-zinc-100 py-20 text-center">
        <h1 className="text-5xl font-serif text-zinc-900 mb-4">Cửa Hàng</h1>
        <p className="text-zinc-400 italic font-serif">Khám phá vẻ đẹp của thiên nhiên</p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 flex flex-col lg:flex-row gap-12">
        {/* SIDEBAR */}
        <aside className="w-full lg:w-64 space-y-10">
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-widest uppercase">Tìm kiếm</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Tên hoa..."
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-zinc-100 outline-none focus:border-rose-300"
                value={searchQuery}
                onChange={(e) => updateURL('search', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-widest uppercase">Danh mục</h3>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => updateURL('category', 'All')}
                className={`text-left py-1 text-sm ${selectedCategory === 'All' ? 'text-rose-500 font-bold' : 'text-zinc-500'}`}
              >
                Tất cả
              </button>
              {categories.map(cat => (
                <button
                  key={cat._id}
                  onClick={() => updateURL('category', cat._id)}
                  className={`text-left py-1 text-sm ${selectedCategory === cat._id ? 'text-rose-500 font-bold' : 'text-zinc-500'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl border border-zinc-50">
            <p className="text-sm text-zinc-400">Kết quả: {displayProducts.length}</p>
            <select
              className="text-sm font-bold outline-none bg-transparent"
              value={sortBy}
              onChange={(e) => updateURL('sort', e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="price-low">Giá thấp</option>
              <option value="price-high">Giá cao</option>
            </select>
          </div>

          {loading ? (
            <div className="py-20 text-center animate-pulse">Đang tải...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentItems.map(p => <ProductCard key={p._id} product={p} />)}
              {currentItems.length === 0 && <div className="col-span-full py-20 text-center italic text-zinc-400">Không tìm thấy sản phẩm nào.</div>}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-16 flex justify-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => updateURL('page', (i + 1).toString())}
                  className={`h-10 w-10 rounded-lg text-sm font-bold ${currentPage === i + 1 ? 'bg-rose-500 text-white' : 'bg-white border border-zinc-100'}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}