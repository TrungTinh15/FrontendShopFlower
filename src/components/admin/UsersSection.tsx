import { Search, Plus, MoreVertical } from 'lucide-react';
import { Pagination } from './Pagination';

interface UsersSectionProps {
  users: any[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  ITEMS_PER_PAGE: number;
  handleMenuOpen: (event: React.MouseEvent<HTMLButtonElement>, id: string, type: any) => void;
  setIsUserModalOpen: (open: boolean) => void;
  setEditingItem: (item: any) => void;
}

export const UsersSection = ({
  users = [], // Thêm default value là mảng rỗng để tránh lỗi .filter
  searchQuery,
  setSearchQuery,
  currentPage,
  setCurrentPage,
  ITEMS_PER_PAGE,
  handleMenuOpen,
  setIsUserModalOpen,
  setEditingItem
}: UsersSectionProps) => {

  // SỬA LỖI 1: Thêm kiểm tra tồn tại (optional chaining) để tránh crash nếu dữ liệu thiếu name/email
  // SỬA LỖI 2: Đưa email về toLowerCase để tìm kiếm không phân biệt hoa thường
  const filteredUsers = users.filter(u =>
    (u.name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
    (u.email?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  );

  // Tính toán dữ liệu hiển thị sau khi phân trang
  const paginatedUsers = filteredUsers.slice(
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
            placeholder="Tìm người dùng theo tên hoặc email..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset về trang 1 khi tìm kiếm
            }}
            className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rose-500"
          />
        </div>
        <button
          onClick={() => { setEditingItem(null); setIsUserModalOpen(true); }}
          className="flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-8 py-3 text-xs font-bold text-white transition-transform hover:scale-105 tracking-widest uppercase"
        >
          <Plus className="h-4 w-4" /> THÊM NGƯỜI DÙNG
        </button>
      </div>

      <div className="rounded-3xl border border-zinc-100 bg-white p-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-100 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="pb-4">Người dùng</th>
                <th className="pb-4">Email</th>
                <th className="pb-4">Vai trò</th>
                <th className="pb-4">Trạng thái</th>
                <th className="pb-4">Ngày tham gia</th>
                <th className="pb-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => {
                  // SỬA LỖI 3: MongoDB dùng _id, UI dùng id. Phải lấy cả hai trường hợp.
                  const userId = user._id || user.id;

                  return (
                    <tr key={userId} className="group hover:bg-zinc-50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 overflow-hidden rounded-full bg-rose-100 flex items-center justify-center font-bold text-rose-500 uppercase">
                            {user.avatar ? (
                              <img src={user.avatar} alt="" className="h-full w-full object-cover" />
                            ) : (
                              user.name?.charAt(0)
                            )}
                          </div>
                          <p className="text-sm font-medium text-zinc-900">{user.name}</p>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-zinc-500">{user.email}</td>
                      <td className="py-4">
                        <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${user.role === 'admin' ? 'bg-rose-50 text-rose-500' : 'bg-zinc-50 text-zinc-500'
                          }`}>
                          {user.role || 'user'}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${user.status === 'Hoạt động' || user.status === 'active' ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'
                          }`}>
                          {user.status || 'Hoạt động'}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-zinc-400">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN') : (user.joined || 'N/A')}
                      </td>
                      <td className="py-4 text-right">
                        <button
                          onClick={(e) => handleMenuOpen(e, userId, 'user')}
                          className="rounded-lg p-2 hover:bg-zinc-100 transition-colors"
                        >
                          <MoreVertical className="h-4 w-4 text-zinc-400" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-20 text-center font-serif italic text-zinc-400">
                    Không tìm thấy người dùng nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {filteredUsers.length > ITEMS_PER_PAGE && (
          <div className="mt-8">
            <Pagination
              totalItems={filteredUsers.length}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </div>
        )}
      </div>
    </div>
  );
};