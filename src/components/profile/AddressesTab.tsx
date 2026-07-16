import { MapPin, Plus, Edit2, Trash2 } from 'lucide-react';
import { UserAddress } from '../../types';

interface AddressesTabProps {
  addresses: UserAddress[];
  onAdd: () => void;
  onEdit: (address: UserAddress) => void;
  onRemove: (id: string | number) => void;
}

export function AddressesTab({ addresses, onAdd, onEdit, onRemove }: AddressesTabProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-serif text-zinc-900">Địa chỉ giao hàng</h2>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 text-rose-500 hover:text-rose-600 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span className="text-xs font-bold tracking-widest uppercase">Thêm địa chỉ</span>
        </button>
      </div>
      <div className="space-y-6">
        {addresses?.length > 0 ? addresses.map((addr) => (
          <div key={addr._id || addr.id} className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="h-14 w-14 rounded-2xl bg-zinc-50 flex items-center justify-center">
                <MapPin className="h-6 w-6 text-zinc-300" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-bold text-zinc-900">{addr.type}</p>
                  {addr.isDefault && (
                    <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-500 text-[8px] font-bold tracking-widest uppercase">Mặc định</span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 mt-1">{addr.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(addr)}
                className="h-10 w-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition-all"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => onRemove(addr._id || addr.id!)}
                className="h-10 w-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-red-500 transition-all"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )) : (
          <div className="py-20 text-center bg-white rounded-[2rem] border border-zinc-100">
            <MapPin className="h-12 w-12 text-zinc-100 mx-auto mb-4" />
            <p className="text-zinc-400 font-serif italic">Chưa có địa chỉ nào.</p>
          </div>
        )}
      </div>
    </section>
  );
}
