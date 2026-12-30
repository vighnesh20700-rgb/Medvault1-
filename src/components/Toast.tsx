import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { ToastMessage } from '../types';

export function Toast({ toast }: { toast: ToastMessage | null }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-medium shadow-xl flex items-center gap-2 whitespace-nowrap animate-up"
    >
      {toast.kind === 'warn' ? (
        <AlertCircle className="w-4 h-4 text-amber-400 dark:text-amber-600 shrink-0" aria-hidden="true" />
      ) : toast.kind === 'info' ? (
        <Info className="w-4 h-4 text-sky-400 dark:text-sky-600 shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" aria-hidden="true" />
      )}
      <span>{toast.text}</span>
    </div>
  );
}
