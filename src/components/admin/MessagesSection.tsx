import { Search, MoreVertical } from 'lucide-react';
import { Pagination } from './Pagination';

interface MessagesSectionProps {
  messages: any[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  ITEMS_PER_PAGE: number;
  handleMenuOpen: (event: React.MouseEvent<HTMLButtonElement>, id: string, type: any) => void;
}

export const MessagesSection = ({
  messages,
  searchQuery,
  setSearchQuery,
  currentPage,
  setCurrentPage,
  ITEMS_PER_PAGE,
  handleMenuOpen
}: MessagesSectionProps) => {
  const filteredMessages = messages?.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.subject.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Tìm tin nhắn..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rose-500"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-zinc-100 bg-white p-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-100 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                <th className="pb-4">Người gửi</th>
                <th className="pb-4">Chủ đề</th>
                <th className="pb-4">Ngày gửi</th>
                <th className="pb-4">Trạng thái</th>
                <th className="pb-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {filteredMessages
                ?.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
                .map((msg) => (
                <tr key={msg.id} className="group hover:bg-zinc-50">
                  <td className="py-4">
                    <p className="text-sm font-medium text-zinc-900">{msg.name}</p>
                    <p className="text-xs text-zinc-400">{msg.email}</p>
                  </td>
                  <td className="py-4 text-sm text-zinc-600 font-medium">{msg.subject}</td>
                  <td className="py-4 text-sm text-zinc-400">{msg.date}</td>
                  <td className="py-4">
                    <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      msg.status === 'Chưa đọc' ? 'bg-rose-50 text-rose-500' : 
                      msg.status === 'Đã đọc' ? 'bg-zinc-50 text-zinc-400' : 
                      'bg-emerald-50 text-emerald-500'
                    }`}>
                      {msg.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button 
                      onClick={(e) => handleMenuOpen(e, msg.id, 'message')}
                      className="rounded-lg p-2 hover:bg-zinc-100 transition-colors"
                    >
                      <MoreVertical className="h-4 w-4 text-zinc-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination 
          totalItems={filteredMessages?.length || 0}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </div>
    </div>
  );
};
