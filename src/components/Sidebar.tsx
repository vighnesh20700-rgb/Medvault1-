import {
  Bookmark,
  BookOpen,
  Home,
  LayoutGrid,
  Library,
  MessageSquarePlus,
  Settings2,
  Siren,
  Stethoscope,
  X,
} from 'lucide-react';
import { SPECIALTIES } from '../data/config';
import type { GuideItem, TabId, TierFilter } from '../types';
import { SpecialtyIcon } from './SpecialtyIcon';

interface SidebarProps {
  open: boolean;
  activeTab: TabId;
  category: string;
  tier: TierFilter;
  files: GuideItem[];
  pinnedCount: number;
  onClose: () => void;
  onSelectTab: (tab: TabId) => void;
  onSelectCategory: (cat: string) => void;
  onSelectTier: (tier: TierFilter) => void;
  onOpenRequest: () => void;
  onOpenSetup: () => void;
}

export function Sidebar({
  open,
  activeTab,
  category,
  tier,
  files,
  pinnedCount,
  onClose,
  onSelectTab,
  onSelectCategory,
  onSelectTier,
  onOpenRequest,
  onOpenSetup,
}: SidebarProps) {
  const counts: Record<string, number> = {};
  let emergencyCount = 0;
  let coreCount = 0;
  files.forEach((f) => {
    counts[f.specialty] = (counts[f.specialty] || 0) + 1;
    if (f.aiTier === 'Emergency') emergencyCount += 1;
    else if (f.aiTier === 'Core') coreCount += 1;
  });
  const classifiedCount = emergencyCount + coreCount;

  const navBtnClass = (isActive: boolean) =>
    `w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
      isActive
        ? 'nav-active'
        : 'border border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
    }`;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Library navigation"
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-72 shrink-0 glass-chrome border-r flex flex-col transform transition-transform duration-200 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-teal-500/20">
              <Stethoscope className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold tracking-tight truncate leading-tight text-slate-900 dark:text-white">
                MedVault
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                {files.length} PDFs · 6h sync
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 no-scrollbar">
          <nav className="space-y-1" aria-label="Workspace">
            <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Workspace
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              aria-current={activeTab === 'home' ? 'page' : undefined}
              className={navBtnClass(activeTab === 'home')}
            >
              <span className="flex items-center gap-2.5">
                <Home className="w-4 h-4" aria-hidden="true" />
                Home
              </span>
              <span className="text-[11px] font-medium opacity-75">Daily</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('guides')}
              aria-current={activeTab === 'guides' && tier === 'ALL' ? 'page' : undefined}
              className={navBtnClass(activeTab === 'guides' && tier === 'ALL')}
            >
              <span className="flex items-center gap-2.5">
                <Library className="w-4 h-4" aria-hidden="true" />
                All Guides
              </span>
              <span className="text-[11px] font-semibold tabular-nums opacity-75">
                {files.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('pinned')}
              aria-current={activeTab === 'pinned' ? 'page' : undefined}
              className={navBtnClass(activeTab === 'pinned')}
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-amber-500" aria-hidden="true" />
                Saved Guides
              </span>
              <span className="text-[11px] font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                {pinnedCount}
              </span>
            </button>
          </nav>

          <div className="space-y-1">
            <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Topic Type
            </div>
            <button
              type="button"
              onClick={() => onSelectTier('Emergency')}
              aria-current={activeTab === 'guides' && tier === 'Emergency' ? 'page' : undefined}
              className={navBtnClass(activeTab === 'guides' && tier === 'Emergency')}
            >
              <span className="flex items-center gap-2.5">
                <Siren className="w-4 h-4 text-rose-500" aria-hidden="true" />
                Emergency
              </span>
              <span className="text-[11px] font-semibold tabular-nums text-rose-600 dark:text-rose-400">
                {classifiedCount > 0 ? emergencyCount : '—'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTier('Core')}
              aria-current={activeTab === 'guides' && tier === 'Core' ? 'page' : undefined}
              className={navBtnClass(activeTab === 'guides' && tier === 'Core')}
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-sky-500" aria-hidden="true" />
                Core Medicine
              </span>
              <span className="text-[11px] font-semibold tabular-nums text-sky-600 dark:text-sky-400">
                {classifiedCount > 0 ? coreCount : '—'}
              </span>
            </button>
          </div>

          <div className="space-y-1">
            <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Categories
            </div>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectCategory('ALL')}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  category === 'ALL' && activeTab === 'guides'
                    ? 'nav-active font-semibold'
                    : 'border border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate">All Categories</span>
                </span>
                <span className="text-[11px] font-semibold tabular-nums opacity-75">
                  {files.length}
                </span>
              </button>

              {SPECIALTIES.map((s) => {
                const count = counts[s.id] || 0;
                const active = category === s.id && activeTab === 'guides';
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectCategory(s.id)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      active
                        ? 'nav-active font-semibold'
                        : 'border border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80'
                    } ${count === 0 ? 'opacity-45' : ''}`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg bg-gradient-to-br ${s.grad} text-white flex items-center justify-center shrink-0`}
                      >
                        <SpecialtyIcon name={s.icon} className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">{s.short}</span>
                    </span>
                    <span className="text-[11px] font-semibold tabular-nums opacity-75">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-3 border-t border-slate-200/70 dark:border-slate-800/70 shrink-0 space-y-2">
          <button
            type="button"
            onClick={onOpenSetup}
            className="sm:hidden w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl glass-pill border text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
            Sync &amp; Edit Settings
          </button>
          <button
            type="button"
            onClick={onOpenRequest}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition cursor-pointer shadow-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
            Request a Topic
          </button>
        </div>
      </aside>
    </>
  );
}
