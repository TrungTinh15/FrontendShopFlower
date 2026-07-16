import React from 'react';
import { Search, Plus, XCircle, MoreVertical } from 'lucide-react';
import { Link } from 'react-router-dom';
// Đảm bảo đường dẫn này đúng với project của bạn
import { formatPrice } from '../../lib/utils';
import { Pagination } from './Pagination';

interface ProductsSectionProps {
  products: any[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  ITEMS_PER_PAGE: number;
  handleMenuOpen: (event: React.MouseEvent<HTMLButtonElement>, id: string, type: any) => void;
}

export const ProductsSection = ({
  products = [], // Mặc định là mảng rỗng
  searchQuery = '',
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  currentPage,
  setCurrentPage,
  ITEMS_PER_PAGE,
  handleMenuOpen
}: ProductsSectionProps) => {

  // 1. Kiểm tra an toàn: Nếu products không phải mảng thì gán mảng rỗng
  const safeProducts = Array.isArray(products) ? products : [];

  // 2. Logic Lọc (Filter) - Thêm kiểm tra optional chaining (?.) để tránh crash
  const filteredProducts = safeProducts.filter(p => {
    if (!p) return false;

    const name = (p.name || "").toLowerCase();
    const pId = (p._id || p.id || "").toString();

    // Lấy tên Category để lọc
    let categoryName = "";
    if (p.categoryId && typeof p.categoryId === 'object') {
      categoryName = p.categoryId.name || "";
    } else {
      categoryName = p.category || p.categoryId || "";
    }

    const matchesSearch = name.includes(searchQuery.toLowerCase()) || pId.includes(searchQuery);
    const matchesCategory = !selectedCategory || categoryName === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // 3. Logic Phân trang
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="space-y-8">
      {/* THANH TÌM KIẾM & NÚT THÊM */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Tìm tên sản phẩm hoặc ID..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rose-500"
            />
          </div>
          {selectedCategory && (
            <div className="flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-xs font-bold text-rose-500">
              <span>{selectedCategory}</span>
              <button onClick={() => { setSelectedCategory(null); setCurrentPage(1); }}>
                <XCircle className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
        <Link
          to="/admin/products/new"
          className="flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-8 py-3 text-xs font-bold text-white uppercase tracking-widest hover:bg-rose-600 transition-all"
        >
          <Plus className="h-4 w-4" /> THÊM SẢN PHẨM
        </Link>
      </div>

      {/* BẢNG DỮ LIỆU */}
      <div className="rounded-[2rem] border border-zinc-100 bg-white p-8 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="pb-6 pl-4">Sản phẩm</th>
                <th className="pb-6">Phân loại</th>
                <th className="pb-6">Giá</th>
                <th className="pb-4">Kho</th>
                <th className="pb-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {paginatedProducts.length > 0 ? (
                paginatedProducts.map((product) => {
                  const pId = product._id || product.id;
                  const displayCategory = (product.categoryId && typeof product.categoryId === 'object')
                    ? product.categoryId.name
                    : (product.category || "Chưa phân loại");

                  return (
                    <tr key={pId} className="group hover:bg-zinc-50/50 transition-colors">
                      <td className="py-5 pl-4">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 overflow-hidden rounded-xl bg-zinc-100">
                            <img
                              src={product.image || (product.images && product.images[0]?.url) || (product.images && product.images[0]) || 'https://via.placeholder.com/100'}
                              alt=""
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-zinc-900">{product.name || 'Không tên'}</p>
                            <p className="text-[9px] text-zinc-400 font-mono uppercase">ID: {pId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        {displayCategory}
                      </td>
                      <td className="py-5 text-sm font-bold text-zinc-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="py-5 text-sm text-zinc-600">
                        {product.stock}
                      </td>
                      <td className="py-5 text-right pr-4">
                        <button
                          onClick={(e) => handleMenuOpen(e, pId, 'product')}
                          className="p-2 hover:bg-white rounded-lg transition-all text-zinc-400 hover:text-zinc-900"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-zinc-400 italic text-sm">
                    {safeProducts.length === 0 ? "Chưa có sản phẩm nào trong cửa hàng." : "Không tìm thấy sản phẩm phù hợp."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          totalItems={filteredProducts.length}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </div>
    </div>
  );
};