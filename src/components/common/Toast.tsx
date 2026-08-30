import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-in slide-in-from-top-3 fade-in ${
            t.type === 'error'
              ? 'bg-red-950/90 text-red-100 border-red-800'
              : t.type === 'info'
              ? 'bg-stone-900/95 text-stone-100 border-stone-700'
              : 'bg-[#121212]/95 text-white border-[#E5A922]/50'
          }`}
        >
          <div className="shrink-0 mt-0.5">
            {t.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400" />}
            {t.type === 'info' && <Info className="w-5 h-5 text-sky-400" />}
            {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#E5A922]" />}
          </div>

          <div className="flex-1 text-xs sm:text-sm font-medium leading-snug">
            {t.message}
          </div>

          <button
            onClick={() => removeToast(t.id)}
            className="text-stone-400 hover:text-white p-0.5 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export const Toast = ToastContainer;

