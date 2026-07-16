import React, { useMemo, useEffect } from 'react';
import { Search, Plus, MoreVertical, Tag, Package } from 'lucide-react';
import { Pagination } from './Pagination';

export const CategoriesSection = ({
  categories = [],
  products = [],
  searchQuery = "",
  setSearchQuery,
  currentPage = 1,
  setCurrentPage,
  ITEMS_PER_PAGE = 8,
  handleMenuOpen,
  setIsCategoryModalOpen,
  setEditingItem,
  setSelectedCategory,
  setActiveTab
}: any) => {

  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeProducts = Array.isArray(products) ? products : [];

  // LOGIC ĐẾM SẢN PHẨM: Khớp theo cả Tên và ID
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};

    safeProducts.forEach(p => {
      // 1. Lấy tên danh mục từ sản phẩm (Ví dụ: "Hoa Tươi")
      if (p.category) {
        const nameKey = p.category.toString().trim();
        counts[nameKey] = (counts[nameKey] || 0) + 1;
      }

      // 2. Lấy ID danh mục từ sản phẩm (Nếu có)
      const pCatId = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
      if (pCatId) {
        counts[pCatId.toString()] = (counts[pCatId.toString()] || 0) + 1;
      }
    });

    return counts;
  }, [safeProducts]);

  const filteredCategories = useMemo(() => {
    return safeCategories.filter(c =>
      c?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c?.slug?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [safeCategories, searchQuery]);

  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-8">
      {/* Search & Add Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Tìm danh mục..."
            value={searchQuery}
            onChange={(e) => setSearchQuery?.(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rose-500"
          />
        </div>
        <button
          onClick={() => { setEditingItem?.(null); setIsCategoryModalOpen?.(true); }}
          className="flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-8 py-3 text-xs font-bold text-white uppercase tracking-widest hover:scale-105 transition-all"
        >
          <Plus className="h-4 w-4" /> THÊM DANH MỤC
        </button>
      </div>

      {/* Grid Danh mục */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {paginatedCategories.map((cat) => {
          // Lấy ID và Tên của danh mục hiện tại
          const catId = (cat._id || cat.id)?.toString();
          const catName = cat.name?.toString().trim();

          // Lấy số lượng: Ưu tiên khớp theo Tên (vì hình ảnh của bạn hiển thị theo tên)
          // Nếu không có tên thì khớp theo ID
          const productCount = categoryCounts[catName] || categoryCounts[catId] || 0;

          return (
            <div
              key={catId}
              onClick={() => {
                setSelectedCategory?.(catId);
                setActiveTab?.('products');
              }}
              className="group flex flex-col rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm cursor-pointer hover:border-rose-200 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-2xl overflow-hidden bg-rose-50 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  {cat.image ? <img src={cat.image} className="h-full w-full object-cover" /> : <Tag className="h-6 w-6" />}
                </div>
                <button onClick={(e) => { e.stopPropagation(); handleMenuOpen?.(e, catId, 'category'); }}>
                  <MoreVertical className="h-4 w-4 text-zinc-400" />
                </button>
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-serif font-medium text-zinc-900 group-hover:text-rose-500 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[9px] text-zinc-400 font-serif italic mb-2 uppercase tracking-tighter">
                  Slug: {cat.slug}
                </p>
                <p className="text-xs text-zinc-500 line-clamp-2 mb-4 h-8">
                  {cat.description || "Không có mô tả."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
                <div className="flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5 text-zinc-400" />
                  <span className="text-xs font-bold text-zinc-900">
                    {productCount} sản phẩm
                  </span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${cat.status === 'Hiển thị' ? 'text-emerald-500' : 'text-zinc-400'
                  }`}>{cat.status || 'Hiển thị'}</span>
              </div>
            </div>
          );
        })}
      </div>

      <Pagination
        totalItems={filteredCategories.length}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        itemsPerPage={ITEMS_PER_PAGE}
      />
    </div>
  );
};