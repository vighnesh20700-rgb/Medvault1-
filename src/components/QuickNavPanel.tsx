import {
  ArrowRight,
  Bookmark,
  Compass,
  Download,
  Library,
  MessageSquarePlus,
  Settings2,
  Shuffle,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { TabId } from '../types';

interface QuickNavLink {
  id: string;
  label: string;
  description: string;
  icon: ReactNode;
  accent: string;
  onClick: () => void;
}

interface QuickNavPanelProps {
  onSelectTab: (tab: TabId) => void;
  onOpenSetup: () => void;
  onOpenRequest: () => void;
  onExportBackup: () => void;
  onShuffleDaily: () => void;
}

export function QuickNavPanel({
  onSelectTab,
  onOpenSetup,
  onOpenRequest,
  onExportBackup,
  onShuffleDaily,
}: QuickNavPanelProps) {
  const links: QuickNavLink[] = [
    {
      id: 'all-guides',
      label: 'All Clinical Guides',
      description: 'Browse full indexed library',
      icon: <Library className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400',
      onClick: () => onSelectTab('guides'),
    },
    {
      id: 'saved',
      label: 'Saved Guides',
      description: 'Your pinned bedside list',
      icon: <Bookmark className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
      onClick: () => onSelectTab('pinned'),
    },
    {
      id: 'sync-edit',
      label: 'Sync & Feed Setup',
      description: 'Configure 6-hour Drive sync',
      icon: <Settings2 className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
      onClick: onOpenSetup,
    },
    {
      id: 'request',
      label: 'Request a Topic',
      description: 'Suggest a missing PDF guide',
      icon: <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
      onClick: onOpenRequest,
    },
    {
      id: 'shuffle',
      label: 'Shuffle Daily Topic',
      description: 'Preview another random guide',
      icon: <Shuffle className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400',
      onClick: onShuffleDaily,
    },
    {
      id: 'export',
      label: 'Export Backup',
      description: 'Download saved guides JSON',
      icon: <Download className="w-4 h-4" aria-hidden="true" />,
      accent: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
      onClick: onExportBackup,
    },
  ];

  return (
    <section aria-label="Quick navigation links" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Compass className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          Quick Navigation
        </h2>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">Shortcuts</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {links.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="group card-lift text-left glass-card border rounded-2xl p-3.5 cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 truncate transition-colors">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {item.description}
                </div>
              </div>
            </div>
            <ArrowRight
              className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:translate-x-0.5 transition shrink-0"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
