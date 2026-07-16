import { Check } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';

export const Toast = () => {
  const { show, message, submessage } = useToastStore();

  if (!show) return null;

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 bg-zinc-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 min-w-[300px]">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
        <Check className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm font-bold">{message}</p>
        <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-0.5">{submessage}</p>
      </div>
    </div>
  );
};
