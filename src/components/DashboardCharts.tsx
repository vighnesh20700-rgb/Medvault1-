import {
  AlertCircle,
  BarChart3,
  BookmarkCheck,
  Loader2,
  PieChart,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import type { GuideItem, TabId, TierFilter } from '../types';
import {
  computeLibraryStats,
  computeSpecialtyBreakdown,
  computeUploadTimeline,
} from '../utils/dashboard';

interface DashboardChartsProps {
  files: GuideItem[];
  savedCount: number;
  aiClassifying: boolean;
  aiError: string | null;
  onClassifyAI: (force?: boolean) => void;
  onSelectCategory: (cat: string) => void;
  onSelectTier: (tier: TierFilter) => void;
  onSelectTab: (tab: TabId) => void;
}

export function DashboardCharts({
  files,
  savedCount,
  aiClassifying,
  aiError,
  onClassifyAI,
  onSelectCategory,
  onSelectTier,
  onSelectTab,
}: DashboardChartsProps) {
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  const specialtyRows = computeSpecialtyBreakdown(files);
  const maxSpecialty = Math.max(1, ...specialtyRows.map((r) => r.total));
  const timeline = computeUploadTimeline(files);
  const maxTimeline = Math.max(1, ...timeline.map((t) => t.count));
  const stats = computeLibraryStats(files, savedCount);
  const hasAI = stats.classifiedCount > 0;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const emergencyDash = hasAI ? (stats.emergencyPercent / 100) * circumference : 0;
  const coreDash = hasAI ? circumference - emergencyDash : 0;

  const activePoint = timeline.find((p) => p.dateKey === hoveredDate) ?? timeline[timeline.length - 1];

  return (
    <section aria-label="Library analytics and chart panels" className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          Library Overview &amp; Charts
        </h2>
        <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          {hasAI
            ? `${stats.classifiedCount} of ${stats.totalGuides} topics classified`
            : `${stats.totalGuides} guides across ${stats.specialtyCount} specialties`}
        </span>
      </div>

      {/* Row 1: Specialty Distribution (2 cols) + Topic Mix Donut (1 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        <div className="lg:col-span-2 glass-card rounded-2xl border p-5 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Guides by Specialty
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {hasAI
                  ? 'Emergency vs. Core Medicine breakdown. Select any specialty to filter.'
                  : 'Distribution of clinical PDFs across categories. Select a bar to filter.'}
              </p>
            </div>
            {hasAI && (
              <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-300 shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" aria-hidden="true" />
                  Emergency
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-sky-500" aria-hidden="true" />
                  Core
                </span>
              </div>
            )}
          </div>

          <div
            data-testid="chart-specialty-distribution"
            className="space-y-2.5"
            role="list"
            aria-label="Guide count by specialty"
          >
            {specialtyRows.map((row) => {
              const totalPct = (row.total / maxSpecialty) * 100;
              const emergencyShare = row.total ? (row.emergency / row.total) * 100 : 0;
              const coreShare = row.total ? (row.core / row.total) * 100 : 0;
              const unclassifiedShare = row.total ? (row.unclassified / row.total) * 100 : 0;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => onSelectCategory(row.id)}
                  className="w-full group flex items-center gap-3 text-left cursor-pointer rounded-lg py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  aria-label={
                    hasAI
                      ? `${row.id}: ${row.total} guides (${row.emergency} Emergency, ${row.core} Core)`
                      : `${row.id}: ${row.total} guides`
                  }
                >
                  <span className="w-24 sm:w-28 text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-teal-700 dark:group-hover:text-teal-300 truncate shrink-0 transition-colors">
                    {row.short}
                  </span>
                  <div className="flex-1 h-4 rounded-md bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden">
                    {hasAI ? (
                      <div
                        className="h-full flex rounded-md overflow-hidden"
                        style={{ width: `${totalPct}%` }}
                      >
                        {emergencyShare > 0 && (
                          <div
                            className="h-full bg-rose-500 group-hover:bg-rose-400 transition-colors"
                            style={{ width: `${emergencyShare}%` }}
                          />
                        )}
                        {coreShare > 0 && (
                          <div
                            className="h-full bg-sky-500 group-hover:bg-sky-400 transition-colors"
                            style={{ width: `${coreShare}%` }}
                          />
                        )}
                        {unclassifiedShare > 0 && (
                          <div
                            className="h-full bg-slate-400/70 dark:bg-slate-600"
                            style={{ width: `${unclassifiedShare}%` }}
                          />
                        )}
                      </div>
                    ) : (
                      <div
                        className={`h-full rounded-md bg-gradient-to-r ${row.grad} group-hover:opacity-90 transition-opacity`}
                        style={{ width: `${totalPct}%` }}
                      />
                    )}
                  </div>
                  <span className="w-8 text-right text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums shrink-0">
                    {row.total}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Donut Chart: Topic Mix (Emergency vs Core) */}
        <div
          data-testid="chart-topic-mix"
          className="glass-card rounded-2xl border p-5 flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <PieChart className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                Topic Mix
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Grouped by clinical acuity during sync
              </p>
            </div>
            <button
              type="button"
              onClick={() => onClassifyAI(hasAI)}
              disabled={aiClassifying}
              title={hasAI ? 'Refresh topic classification' : 'Update topic classification'}
              aria-label={hasAI ? 'Refresh topic classification' : 'Update topic classification'}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition cursor-pointer disabled:opacity-60 disabled:cursor-wait shrink-0"
            >
              {aiClassifying ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="flex flex-col items-center justify-center py-1">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg
                viewBox="0 0 132 132"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={
                  hasAI
                    ? `Topic mix: ${stats.emergencyPercent}% Emergency, ${stats.corePercent}% Core Medicine`
                    : `${stats.totalGuides} guides awaiting classification`
                }
              >
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  className="text-slate-200/80 dark:text-slate-800"
                />
                {hasAI && stats.coreGuides > 0 && (
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="16"
                    strokeDasharray={`${coreDash} ${circumference}`}
                    strokeDashoffset={-emergencyDash}
                    strokeLinecap="butt"
                  />
                )}
                {hasAI && stats.emergencyGuides > 0 && (
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="16"
                    strokeDasharray={`${emergencyDash} ${circumference}`}
                    strokeLinecap="butt"
                  />
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
                {aiClassifying && !hasAI ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Analyzing…
                    </span>
                  </>
                ) : hasAI ? (
                  <>
                    <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white leading-none tabular-nums">
                      {stats.emergencyPercent}%
                    </span>
                    <span className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold mt-1">
                      Emergency
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-tight">
                      Sync pending
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {hasAI ? (
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectTier('Emergency')}
                className="w-full text-left space-y-1 group cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold group-hover:text-rose-600 dark:group-hover:text-rose-400 inline-flex items-center gap-1.5 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-rose-500" aria-hidden="true" />
                    Emergency
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {stats.emergencyGuides} ({stats.emergencyPercent}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all"
                    style={{ width: `${stats.emergencyPercent}%` }}
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectTier('Core')}
                className="w-full text-left space-y-1 group cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold group-hover:text-sky-600 dark:group-hover:text-sky-400 inline-flex items-center gap-1.5 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden="true" />
                    Core Medicine
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {stats.coreGuides} ({stats.corePercent}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-sky-500 transition-all"
                    style={{ width: `${stats.corePercent}%` }}
                  />
                </div>
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-2.5">
              {aiError ? (
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-2.5 text-[11px] text-amber-800 dark:text-amber-200 leading-snug">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{aiError}</span>
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Acute Emergency protocols and Core Medicine topics are categorized automatically
                  during sync.
                </p>
              )}
              <button
                type="button"
                onClick={() => onClassifyAI(false)}
                disabled={aiClassifying}
                className="w-full py-2 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition cursor-pointer inline-flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-wait"
              >
                {aiClassifying ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    Updating Topics…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    {aiError ? 'Retry Classification' : 'Update Classification'}
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Upload Activity Timeline (2 cols) + Study Progress (1 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        <div className="lg:col-span-2 glass-card rounded-2xl border p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                Upload Timeline
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Number of PDF guides added over time.
              </p>
            </div>
            {activePoint && (
              <div className="text-right tabular-nums">
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {activePoint.label}: {activePoint.count} added
                </div>
                {hasAI && (
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {activePoint.emergency} Emergency · {activePoint.core} Core
                  </div>
                )}
              </div>
            )}
          </div>

          <div
            data-testid="chart-upload-timeline"
            className="h-44 flex items-end gap-1.5 sm:gap-2 pt-4 border-b border-slate-200/80 dark:border-slate-800 pb-1"
            role="list"
            aria-label="Guide uploads by date"
          >
            {timeline.map((point) => {
              const totalPct = Math.max(8, (point.count / maxTimeline) * 100);
              const emPct = point.count ? (point.emergency / point.count) * 100 : 0;
              const corePct = point.count ? (point.core / point.count) * 100 : 0;
              const isSelected = activePoint?.dateKey === point.dateKey;
              return (
                <button
                  key={point.dateKey}
                  type="button"
                  onMouseEnter={() => setHoveredDate(point.dateKey)}
                  onFocus={() => setHoveredDate(point.dateKey)}
                  onClick={() => setHoveredDate(point.dateKey)}
                  aria-label={`${point.label}: ${point.count} guides uploaded`}
                  className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-1 group cursor-pointer focus-visible:outline-none"
                >
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums opacity-80 group-hover:opacity-100">
                    {point.count}
                  </span>
                  {hasAI ? (
                    <div
                      className={`w-full max-w-10 rounded-t-lg overflow-hidden flex flex-col justify-end transition-all ${
                        isSelected ? 'ring-2 ring-teal-500/70' : ''
                      }`}
                      style={{ height: `${totalPct}%` }}
                    >
                      {emPct > 0 && <div className="w-full bg-rose-500" style={{ height: `${emPct}%` }} />}
                      {corePct > 0 && <div className="w-full bg-sky-500" style={{ height: `${corePct}%` }} />}
                      {emPct + corePct < 100 && (
                        <div
                          className="w-full bg-slate-400/70 dark:bg-slate-600"
                          style={{ height: `${100 - emPct - corePct}%` }}
                        />
                      )}
                    </div>
                  ) : (
                    <div
                      className={`w-full max-w-10 rounded-t-lg transition-all ${
                        isSelected
                          ? 'bg-gradient-to-t from-teal-600 to-cyan-400 shadow-sm'
                          : 'bg-teal-500/45 dark:bg-teal-400/35 group-hover:bg-teal-500/75'
                      }`}
                      style={{ height: `${totalPct}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums -mt-2">
            <span>{timeline[0]?.label ?? '—'}</span>
            <span>{timeline[timeline.length - 1]?.label ?? '—'}</span>
          </div>
        </div>

        {/* Reading Progress Slot */}
        <div className="glass-card rounded-2xl border p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <BookmarkCheck className="w-4 h-4 text-amber-500" aria-hidden="true" />
              Reading Progress
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Saved guides ready for bedside rounds
            </p>
          </div>

          <div
            data-testid="chart-reading-placeholder"
            className="flex-1 min-h-[120px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-4 flex flex-col items-center justify-center text-center gap-2"
          >
            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums leading-none">
              {stats.savedCount} / {stats.totalGuides}
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {stats.savedPercent}% of library saved for rounds
            </div>
            <div className="w-full max-w-[180px] h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-1">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
                style={{ width: `${Math.max(stats.savedCount > 0 ? 4 : 0, stats.savedPercent)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              {stats.savedCount === 0
                ? 'Star guides to populate your personal study list.'
                : 'Your bookmarks stay saved on this device.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('pinned')}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            Open Saved Guides →
          </button>
        </div>
      </div>
    </section>
  );
}
