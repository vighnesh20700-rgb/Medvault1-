import { EyeOff } from 'lucide-react';

interface ScreenShieldProps {
  visible: boolean;
  reason: string;
  onDismiss: () => void;
}

export function ScreenShield({ visible, reason, onDismiss }: ScreenShieldProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/92 backdrop-blur-2xl"
      role="alert"
      aria-live="assertive"
      onClick={onDismiss}
    >
      <div className="max-w-sm text-center space-y-3">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 text-teal-300 flex items-center justify-center">
          <EyeOff className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="font-display text-lg font-bold text-white">Screen Hidden</h2>
        <p className="text-sm text-slate-300 leading-relaxed">{reason}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition cursor-pointer"
        >
          Resume Viewing
        </button>
      </div>
    </div>
  );
}
