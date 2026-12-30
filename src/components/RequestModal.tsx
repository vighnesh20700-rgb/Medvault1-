import { Copy, MessageSquarePlus, Send, X } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { APP_CONFIG, SPECIALTIES } from '../data/config';
import { buildRequestText } from '../utils/guides';

interface RequestModalProps {
  open: boolean;
  onClose: () => void;
  onCopy: (text: string, msg: string) => void;
  onToast: (msg: string, kind?: 'ok' | 'info' | 'warn') => void;
}

export function RequestModal({ open, onClose, onCopy, onToast }: RequestModalProps) {
  const [topic, setTopic] = useState('');
  const [specialty, setSpecialty] = useState(SPECIALTIES[0].id);
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const message = buildRequestText(topic, specialty, notes);
  const encoded = encodeURIComponent(message);
  const whatsappHref = APP_CONFIG.whatsappNumber
    ? `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  const resetAndClose = () => {
    setTopic('');
    setNotes('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      onToast('Enter a topic name first.', 'warn');
      return;
    }
    onCopy(message, 'Topic request copied — paste in WhatsApp or email!');
    resetAndClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/55 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-modal rounded-2xl border w-full max-w-md overflow-hidden animate-up">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            </div>
            <h2 id="request-modal-title" className="font-display text-base font-bold text-slate-900 dark:text-white">
              Request a Topic
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request modal"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-sm">
          <div className="space-y-1.5">
            <label
              htmlFor="reqTopic"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Topic Name *
            </label>
            <input
              id="reqTopic"
              required
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Approach to Hyponatremia / Acute Pancreatitis"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reqSpecialty"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Category
            </label>
            <select
              id="reqSpecialty"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.short}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reqNotes"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Notes (optional)
            </label>
            <textarea
              id="reqNotes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Specific guideline, dosing table, or protocol to include…"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              Copy Request Message
            </button>
            {topic.trim() ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={resetAndClose}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onToast('Enter a topic name first.', 'warn')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
