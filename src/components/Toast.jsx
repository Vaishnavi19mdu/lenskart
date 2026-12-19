import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 animate-toast pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 bg-black text-white px-5 py-3 text-[13px] font-medium tracking-wide shadow-2xl border border-white/15">
        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
