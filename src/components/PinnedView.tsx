import { Bookmark } from 'lucide-react';
import type { GuideItem, UserProfile } from '../types';
import { getSavedPageForGuide, type ReadingHistoryEntry } from '../utils/history';
import { GuideCard } from './GuideCard';

interface PinnedViewProps {
  files: GuideItem[];
  pinnedIds: Set<string>;
  history: ReadingHistoryEntry[];
  user: UserProfile | null;
  onOpenGuide: (id: string) => void;
  onTogglePin: (id: string) => void;
  onBrowseAll: () => void;
}

export function PinnedView({
  files,
  pinnedIds,
  history,
  user,
  onOpenGuide,
  onTogglePin,
  onBrowseAll,
}: PinnedViewProps) {
  const saved = files.filter((f) => pinnedIds.has(f.id));

  return (
    <div className="space-y-5 animate-up">
      <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800">
        <h1 className="font-display text-xl font-extrabold tracking-tight flex items-center gap-2 text-slate-900 dark:text-white">
          <Bookmark className="w-5 h-5 text-amber-500 fill-amber-400" aria-hidden="true" />
          Saved Guides
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {user
            ? `Saved to ${user.name}'s profile (${user.email}).`
            : 'Stored on your device. Sign in to keep your preferences and saved guides organized by account.'}
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="glass-surface rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <Bookmark className="w-10 h-10 text-amber-300 mx-auto mb-2" aria-hidden="true" />
          <p className="font-display font-bold text-slate-900 dark:text-white">No saved guides yet</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Select the star icon on any guide card to keep it here for quick bedside rounds.
          </p>
          <button
            type="button"
            onClick={onBrowseAll}
            className="mt-4 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
          >
            Browse All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {saved.map((g) => (
            <GuideCard
              key={g.id}
              guide={g}
              isPinned
              resumePage={getSavedPageForGuide(history, g.id)}
              onOpen={onOpenGuide}
              onTogglePin={onTogglePin}
            />
          ))}
        </div>
      )}
    </div>
  );
}
