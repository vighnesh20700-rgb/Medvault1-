import { Star } from 'lucide-react';
import type { GuideItem, GuideTier } from '../types';
import { formatDate, getSpecialtyMeta } from '../utils/guides';
import { prefetchPdfBuffer } from '../utils/pdfCache';
import { SpecialtyIcon } from './SpecialtyIcon';

export function AiTierBadge({ tier }: { tier?: GuideTier }) {
  if (!tier) return null;
  const isEmergency = tier === 'Emergency';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap shrink-0 ${
        isEmergency
          ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70'
          : 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isEmergency ? 'bg-rose-500' : 'bg-sky-500'}`}
        aria-hidden="true"
      />
      {tier}
    </span>
  );
}

interface GuideCardProps {
  guide: GuideItem;
  isPinned: boolean;
  resumePage?: number;
  onOpen: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export function GuideCard({ guide, isPinned, resumePage, onOpen, onTogglePin }: GuideCardProps) {
  const meta = getSpecialtyMeta(guide.specialty);
  return (
    <article className="group glass-card rounded-2xl border p-4 card-lift flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${meta.grad} text-white flex items-center justify-center shrink-0 shadow-sm`}
          >
            <SpecialtyIcon name={meta.icon} className="w-4 h-4" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate leading-tight">
              {meta.short}
            </div>
            {guide.aiTier ? (
              <AiTierBadge tier={guide.aiTier} />
            ) : (
              <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate leading-tight">
                {guide.specialty}
              </div>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onTogglePin(guide.id)}
          aria-label={isPinned ? `Remove ${guide.displayTitle} from saved guides` : `Save ${guide.displayTitle}`}
          aria-pressed={isPinned}
          className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
            isPinned
              ? 'text-amber-500'
              : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
          }`}
        >
          <Star className={`w-4 h-4 ${isPinned ? 'fill-amber-400' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onPointerDown={() => prefetchPdfBuffer(guide.id)}
        onClick={() => onOpen(guide.id)}
        className="text-left flex-1 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      >
        <h3 className="font-display font-bold text-[15px] text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 leading-snug transition-colors">
          {guide.displayTitle}
        </h3>
        <div className="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400 flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
          {guide.tags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
              )}
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </button>

      <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
        <span className="truncate">{formatDate(guide.createdTime)}</span>
        <button
          type="button"
          onPointerDown={() => prefetchPdfBuffer(guide.id)}
          onClick={() => onOpen(guide.id)}
          className="font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
        >
          {resumePage && resumePage > 1 ? `Resume p.${resumePage} →` : 'Read PDF →'}
        </button>
      </div>
    </article>
  );
}

export function GuideRow({ guide, isPinned, resumePage, onOpen, onTogglePin }: GuideCardProps) {
  const meta = getSpecialtyMeta(guide.specialty);
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/60 dark:hover:bg-slate-800/60 transition border-b border-slate-200/60 dark:border-slate-800/70 last:border-b-0">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div
          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${meta.grad} text-white flex items-center justify-center shrink-0`}
        >
          <SpecialtyIcon name={meta.icon} className="w-4 h-4" />
        </div>
        <button
          type="button"
          onPointerDown={() => prefetchPdfBuffer(guide.id)}
          onClick={() => onOpen(guide.id)}
          className="text-left min-w-0 flex-1 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <div className="font-display font-semibold text-sm text-slate-900 dark:text-white truncate hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
            {guide.displayTitle}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
            {guide.specialty} · {formatDate(guide.createdTime)}
            {resumePage && resumePage > 1 ? ` · Stopped p.${resumePage}` : ''}
          </div>
        </button>
      </div>
      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <AiTierBadge tier={guide.aiTier} />
      </div>
      <button
        type="button"
        onClick={() => onTogglePin(guide.id)}
        aria-label={isPinned ? `Remove ${guide.displayTitle} from saved guides` : `Save ${guide.displayTitle}`}
        aria-pressed={isPinned}
        className={`p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700 transition cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          isPinned ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
        }`}
      >
        <Star className={`w-4 h-4 ${isPinned ? 'fill-amber-400' : ''}`} aria-hidden="true" />
      </button>
    </div>
  );
}
