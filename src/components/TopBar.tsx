import {
  Bookmark,
  Clock,
  Download,
  LogOut,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Settings2,
  SlidersHorizontal,
  Sun,
  Upload,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, RefObject } from 'react';
import type { UserProfile } from '../types';
import { getUserInitials } from '../utils/guides';

interface TopBarProps {
  search: string;
  searchInputRef: RefObject<HTMLInputElement | null>;
  syncing: boolean;
  countdownText: string;
  isDark: boolean;
  user: UserProfile | null;
  onOpenSidebar: () => void;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onSync: () => void;
  onOpenSetup: () => void;
  onToggleTheme: () => void;
  onOpenAccount: () => void;
  onGoSaved: () => void;
  onOpenPrefs: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onSignOut: () => void;
}

export function TopBar({
  search,
  searchInputRef,
  syncing,
  countdownText,
  isDark,
  user,
  onOpenSidebar,
  onSearchChange,
  onClearSearch,
  onSync,
  onOpenSetup,
  onToggleTheme,
  onOpenAccount,
  onGoSaved,
  onOpenPrefs,
  onExportBackup,
  onImportBackup,
  onSignOut,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImportBackup(file);
    e.target.value = '';
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 h-16 px-3 sm:px-6 lg:px-8 glass-chrome border-b flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="relative flex-1 max-w-lg min-w-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search guides…"
            aria-label="Search medical guides"
            className={`w-full pl-9 ${
              search ? 'pr-8' : 'pr-3'
            } sm:pr-16 py-2 rounded-xl glass-pill border text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder:text-slate-400`}
          />
          {search && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="Clear search"
              className="absolute right-2 sm:right-9 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
            /
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl glass-pill text-[11px] font-medium text-slate-600 dark:text-slate-300 border tabular-nums whitespace-nowrap shrink-0">
          <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span>{countdownText}</span>
        </div>

        <button
          type="button"
          onClick={onSync}
          disabled={syncing}
          aria-label="Sync guides from Google Drive"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 disabled:opacity-75 text-white shadow-sm shadow-teal-600/20 transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{syncing ? 'Syncing' : 'Sync'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenSetup}
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium glass-pill hover:bg-white/90 dark:hover:bg-slate-800 border text-slate-700 dark:text-slate-200 transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          aria-label="Open sync and edit settings"
        >
          <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">Sync &amp; Edit</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="p-2 rounded-xl glass-pill border hover:bg-white/90 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <div className="relative" ref={menuWrapRef}>
          <button
            type="button"
            onClick={() => {
              if (!user) {
                onOpenAccount();
                return;
              }
              setMenuOpen((prev) => !prev);
            }}
            aria-label={user ? `Account menu for ${user.name}` : 'Sign in to MedVault'}
            aria-expanded={user ? menuOpen : undefined}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl glass-pill hover:bg-white/90 dark:hover:bg-slate-800 border text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <span
              className={`w-6 h-6 rounded-lg flex items-center justify-center overflow-hidden text-[10px] font-bold shrink-0 ${
                user
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300'
              }`}
            >
              {user ? (
                user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getUserInitials(user.name)
                )
              ) : (
                <User className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
            <span className="hidden sm:inline max-w-[100px] truncate">
              {user ? user.name.split(' ')[0] : 'Sign in'}
            </span>
          </button>

          {user && menuOpen && (
            <div className="absolute right-0 mt-2 w-60 glass-modal border rounded-2xl overflow-hidden z-40 animate-up">
              <div className="px-4 py-3 border-b border-slate-200/70 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {user.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {user.email || (user.provider === 'google' ? 'Google account' : 'Local profile')}
                </div>
              </div>
              <div className="p-1.5 space-y-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onGoSaved();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Bookmark className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  Saved Guides
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPrefs();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
                  Preferences
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onExportBackup();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                  Export Backup (JSON)
                </button>
                <label className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                  <span>Import Backup (JSON)</span>
                  <input
                    type="file"
                    accept="application/json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="p-1.5 border-t border-slate-200/70 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-semibold cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
