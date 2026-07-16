import { Heart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/utils';
import { Product } from '../../types';

interface FavoritesTabProps {
  favorites: Product[];
  isLoading: boolean;
  onRemove: (id: string) => void;
}

export function FavoritesTab({ favorites, isLoading, onRemove }: FavoritesTabProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
      </div>
    );
  }

  if (!favorites || favorites.length === 0) {
    return (
      <div className="py-20 text-center bg-white rounded-[2rem] border border-zinc-100">
        <Heart className="h-12 w-12 text-zinc-100 mx-auto mb-4" />
        <p className="text-zinc-400 font-serif italic">Chưa có sản phẩm yêu thích nào.</p>
      </div>
    );
  }

  return (
    <section>
      <h2 className="text-2xl font-serif text-zinc-900 mb-8">Sản phẩm yêu thích</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {favorites.map((product) => (
          <div key={product._id} className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6 group">
            <div className="h-24 w-24 rounded-2xl overflow-hidden">
              <img 
                src={product.images?.[0] || product.image} 
                alt={product.name} 
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-sm font-bold text-zinc-900 line-clamp-1">{product.name}</h3>
              <p className="text-rose-500 font-bold">{formatPrice(product.price)}</p>
              <Link to={`/products/${product._id || product.id}`} className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase hover:text-rose-500 transition-colors">Xem sản phẩm</Link>
            </div>
            <button 
              onClick={() => onRemove(product._id!)}
              className="h-10 w-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-300 hover:text-rose-500 hover:bg-rose-50 transition-all"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
