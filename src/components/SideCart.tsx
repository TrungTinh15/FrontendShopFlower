import { Drawer, IconButton, Divider } from '@mui/material';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatPrice } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';

export const SideCart = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const items = useCartStore((state) => state.items) || [];
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const { totalQty, subTotal } = useMemo(() => {
    return items.reduce((acc, item) => ({
      totalQty: acc.totalQty + (Number(item.quantity) || 0),
      subTotal: acc.subTotal + (Number(item.price) * (Number(item.quantity) || 0))
    }), { totalQty: 0, subTotal: 0 });
  }, [items]);

  const getImageUrl = (product: any) => {
    const fallback = 'https://images.unsplash.com/photo-1522673607200-1648832cee98?w=200';
    if (!product) return fallback;
    let path: any = Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : (product.image || product.img || "");
    if (!path || typeof path !== 'string') return fallback;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path.startsWith('/') ? '' : '/'}${path}`;
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
      <div className="flex h-full flex-col p-6 bg-white">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-rose-500" />
            <h2 className="text-xl font-serif">GIỎ HÀNG ({totalQty})</h2>
          </div>
          <IconButton onClick={onClose}><X /></IconButton>
        </div>
        <Divider className="mb-6" />

        <div className="flex-1 overflow-y-auto space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20 italic text-zinc-400">Giỏ hàng trống</div>
          ) : (
            items.map((item, index) => {
              const product = item.productId || item.product;
              const isPopulated = product && typeof product === 'object';
              const pId = isPopulated ? product._id : (item.productId || item._id);
              const pName = isPopulated ? product.name : "Sản phẩm";
              const pImage = getImageUrl(product);

              return (
                <div key={index} className="flex gap-4 border-b border-zinc-50 pb-4">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-zinc-100 border">
                    <img src={pImage} alt={pName} className="h-full w-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1522673607200-1648832cee98?w=200'; }} />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-medium text-zinc-800 line-clamp-2">{pName}</h3>
                      <button onClick={() => removeItem(pId)} className="text-zinc-300 hover:text-red-500 ml-2"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 border rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(pId, (item.quantity || 1) - 1)} className="p-0.5"><Minus className="h-3 w-3" /></button>
                        <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(pId, (item.quantity || 1) + 1)} className="p-0.5"><Plus className="h-3 w-3" /></button>
                      </div>
                      <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-8 pt-6 border-t">
            <div className="flex justify-between text-xl font-serif mb-6">
              <span>Tổng cộng</span>
              <span className="text-rose-500 font-bold">{formatPrice(subTotal)}</span>
            </div>
            <Link to="/checkout" onClick={onClose} className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 py-4 text-white font-bold uppercase text-xs">THANH TOÁN NGAY <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
      </div>
    </Drawer>
  );
};