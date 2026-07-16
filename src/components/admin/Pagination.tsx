import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  itemsPerPage?: number;
}

export const Pagination = ({ 
  totalItems, 
  currentPage, 
  onPageChange, 
  itemsPerPage = 10 
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return null;

  return (
    <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-6">
      <p className="text-xs text-zinc-400 font-serif italic">
        Hiển thị <span className="font-bold text-zinc-900">{Math.min(totalItems, (currentPage - 1) * itemsPerPage + 1)}</span> - <span className="font-bold text-zinc-900">{Math.min(totalItems, currentPage * itemsPerPage)}</span> trong tổng số <span className="font-bold text-zinc-900">{totalItems}</span> mục
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-100 bg-white text-zinc-400 transition-all hover:border-rose-200 hover:text-rose-500 disabled:opacity-30 disabled:hover:border-zinc-100 disabled:hover:text-zinc-400"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition-all ${
                currentPage === page
                  ? 'bg-zinc-900 text-white shadow-lg shadow-black/10'
                  : 'border border-zinc-100 bg-white text-zinc-400 hover:border-rose-200 hover:text-rose-500'
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-100 bg-white text-zinc-400 transition-all hover:border-rose-200 hover:text-rose-500 disabled:opacity-30 disabled:hover:border-zinc-100 disabled:hover:text-zinc-400"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
