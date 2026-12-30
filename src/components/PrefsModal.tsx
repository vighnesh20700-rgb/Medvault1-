import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { SortOption, UserPrefs, ViewMode } from '../types';

interface PrefsModalProps {
  open: boolean;
  prefs: UserPrefs;
  onClose: () => void;
  onSave: (prefs: UserPrefs) => void;
}

export function PrefsModal({ open, prefs, onClose, onSave }: PrefsModalProps) {
  const [draft, setDraft] = useState<UserPrefs>(prefs);

  useEffect(() => {
    if (open) setDraft(prefs);
  }, [open, prefs]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/55 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prefs-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-modal rounded-2xl border w-full max-w-md overflow-hidden animate-up">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            </div>
            <h2
              id="prefs-modal-title"
              className="font-display text-base font-bold text-slate-900 dark:text-white"
            >
              Personal Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preferences modal"
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div className="space-y-1">
            <label htmlFor="prefTheme" className="font-semibold text-slate-700 dark:text-slate-300">
              Default Theme
            </label>
            <select
              id="prefTheme"
              value={draft.theme}
              onChange={(e) =>
                setDraft((d) => ({ ...d, theme: e.target.value as 'light' | 'dark' }))
              }
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="prefView" className="font-semibold text-slate-700 dark:text-slate-300">
              Default Library View
            </label>
            <select
              id="prefView"
              value={draft.view}
              onChange={(e) => setDraft((d) => ({ ...d, view: e.target.value as ViewMode }))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            >
              <option value="grid">Grid Cards</option>
              <option value="list">Compact List</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="prefSort" className="font-semibold text-slate-700 dark:text-slate-300">
              Default Sort Order
            </label>
            <select
              id="prefSort"
              value={draft.sort}
              onChange={(e) => setDraft((d) => ({ ...d, sort: e.target.value as SortOption }))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            >
              <option value="specialty">Specialty</option>
              <option value="newest">Newest First</option>
              <option value="alpha">A–Z</option>
            </select>
          </div>

          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Night-Shift Dim Filter in PDF Reader
            </span>
            <input
              type="checkbox"
              checked={draft.readerDim}
              onChange={(e) => setDraft((d) => ({ ...d, readerDim: e.target.checked }))}
              className="w-4 h-4 accent-teal-600"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold transition cursor-pointer"
          >
            Save Preferences
          </button>
        </form>
      </div>
    </div>
  );
}
