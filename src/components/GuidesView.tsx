import { LayoutGrid, List, SearchX, Sparkles } from 'lucide-react';
import { SPECIALTIES } from '../data/config';
import type { GuideItem, SortOption, TierFilter, ViewMode } from '../types';
import { filterGuides, getSpecialtyMeta, sortGuides } from '../utils/guides';
import { getSavedPageForGuide, type ReadingHistoryEntry } from '../utils/history';
import { GuideCard, GuideRow } from './GuideCard';
import { SpecialtyIcon } from './SpecialtyIcon';

interface GuidesViewProps {
  files: GuideItem[];
  search: string;
  category: string;
  tier: TierFilter;
  sort: SortOption;
  view: ViewMode;
  pinnedIds: Set<string>;
  history: ReadingHistoryEntry[];
  aiClassifying: boolean;
  onSelectTier: (tier: TierFilter) => void;
  onSelectSort: (sort: SortOption) => void;
  onSelectView: (view: ViewMode) => void;
  onResetFilters: () => void;
  onOpenGuide: (id: string) => void;
  onTogglePin: (id: string) => void;
  onClassifyAI: (force?: boolean) => void;
}

export function GuidesView({
  files,
  search,
  category,
  tier,
  sort,
  view,
  pinnedIds,
  history,
  aiClassifying,
  onSelectTier,
  onSelectSort,
  onSelectView,
  onResetFilters,
  onOpenGuide,
  onTogglePin,
  onClassifyAI,
}: GuidesViewProps) {
  const filtered = sortGuides(filterGuides(files, search, category, tier), sort);
  const isFiltered = search.trim() !== '' || category !== 'ALL' || tier !== 'ALL';
  const emergencyCount = files.filter((f) => f.aiTier === 'Emergency').length;
  const coreCount = files.filter((f) => f.aiTier === 'Core').length;
  const classifiedCount = emergencyCount + coreCount;

  const heading =
    category !== 'ALL'
      ? category
      : tier === 'Emergency'
        ? 'Emergency Guides'
        : tier === 'Core'
          ? 'Core Medicine Guides'
          : 'All Clinical Guides';

  const renderGroupItems = (items: GuideItem[]) =>
    view === 'grid' ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {items.map((g) => (
          <GuideCard
            key={g.id}
            guide={g}
            isPinned={pinnedIds.has(g.id)}
            resumePage={getSavedPageForGuide(history, g.id)}
            onOpen={onOpenGuide}
            onTogglePin={onTogglePin}
          />
        ))}
      </div>
    ) : (
      <div className="rounded-2xl glass-surface border overflow-hidden">
        {items.map((g) => (
          <GuideRow
            key={g.id}
            guide={g}
            isPinned={pinnedIds.has(g.id)}
            resumePage={getSavedPageForGuide(history, g.id)}
            onOpen={onOpenGuide}
            onTogglePin={onTogglePin}
          />
        ))}
      </div>
    );

  const shouldGroup =
    sort === 'specialty' && category === 'ALL' && tier === 'ALL' && search.trim() === '';
  const groups: Record<string, GuideItem[]> = {};
  if (shouldGroup) {
    filtered.forEach((f) => {
      groups[f.specialty] = groups[f.specialty] || [];
      groups[f.specialty].push(f);
    });
  }
  const groupKeys = [
    ...SPECIALTIES.map((s) => s.id).filter((k) => groups[k]),
    ...Object.keys(groups).filter((k) => !SPECIALTIES.some((s) => s.id === k)),
  ];

  const tierOptionClass = (active: boolean, activeTone: string) =>
    `px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
      active
        ? activeTone
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
    }`;

  return (
    <div className="space-y-5 animate-up">
      <div className="flex flex-col gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {heading}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Showing {filtered.length} of {files.length} guides
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {isFiltered && (
              <button
                type="button"
                onClick={onResetFilters}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition cursor-pointer whitespace-nowrap"
              >
                Clear filters
              </button>
            )}
            <select
              aria-label="Sort guides"
              value={sort}
              onChange={(e) => onSelectSort(e.target.value as SortOption)}
              className="text-xs bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
            >
              <option value="specialty">Sort: Specialty</option>
              <option value="newest">Sort: Newest Added</option>
              <option value="alpha">Sort: A – Z</option>
            </select>

            <div
              className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900 p-0.5"
              role="group"
              aria-label="Layout view"
            >
              <button
                type="button"
                onClick={() => onSelectView('grid')}
                aria-label="Card grid view"
                aria-pressed={view === 'grid'}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  view === 'grid'
                    ? 'text-teal-700 bg-teal-50 dark:bg-teal-900/50 dark:text-teal-300'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectView('list')}
                aria-label="Compact list view"
                aria-pressed={view === 'list'}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  view === 'list'
                    ? 'text-teal-700 bg-teal-50 dark:bg-teal-900/50 dark:text-teal-300'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900 p-1"
            role="group"
            aria-label="Topic type filter"
          >
            <button
              type="button"
              onClick={() => onSelectTier('ALL')}
              aria-pressed={tier === 'ALL'}
              className={tierOptionClass(
                tier === 'ALL',
                'bg-teal-600 text-white shadow-sm'
              )}
            >
              All ({files.length})
            </button>
            <button
              type="button"
              onClick={() => onSelectTier('Emergency')}
              aria-pressed={tier === 'Emergency'}
              className={tierOptionClass(
                tier === 'Emergency',
                'bg-rose-600 text-white shadow-sm'
              )}
            >
              Emergency {classifiedCount > 0 ? `(${emergencyCount})` : '(—)'}
            </button>
            <button
              type="button"
              onClick={() => onSelectTier('Core')}
              aria-pressed={tier === 'Core'}
              className={tierOptionClass(
                tier === 'Core',
                'bg-sky-600 text-white shadow-sm'
              )}
            >
              Core {classifiedCount > 0 ? `(${coreCount})` : '(—)'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onClassifyAI(classifiedCount > 0)}
            disabled={aiClassifying}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer disabled:opacity-60 disabled:cursor-wait whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            {aiClassifying
              ? 'Updating topics…'
              : classifiedCount > 0
                ? 'Refresh topics'
                : 'Classify topics'}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <SearchX className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" aria-hidden="true" />
          <p className="font-display font-bold text-slate-900 dark:text-white">No matching guides</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {tier !== 'ALL' && classifiedCount === 0
              ? 'Emergency and Core Medicine tags update automatically during sync.'
              : 'Try searching by abbreviation (STEMI, DKA, PNH, OP) or clear active filters.'}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
            {tier !== 'ALL' && classifiedCount === 0 && (
              <button
                type="button"
                onClick={() => onClassifyAI(false)}
                disabled={aiClassifying}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {aiClassifying ? 'Updating…' : 'Update Classification'}
              </button>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
            >
              Show all guides
            </button>
          </div>
        </div>
      ) : shouldGroup ? (
        <div className="space-y-8">
          {groupKeys.map((key) => {
            const meta = getSpecialtyMeta(key);
            return (
              <section key={key} className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-2">
                  <h2 className="font-display text-sm font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                    <span
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${meta.grad} text-white inline-flex items-center justify-center shrink-0`}
                    >
                      <SpecialtyIcon name={meta.icon} className="w-3.5 h-3.5" />
                    </span>
                    {key}
                  </h2>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {groups[key].length}
                  </span>
                </div>
                {renderGroupItems(groups[key])}
              </section>
            );
          })}
        </div>
      ) : (
        renderGroupItems(filtered)
      )}
    </div>
  );
}
