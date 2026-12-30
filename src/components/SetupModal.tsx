import { Copy, RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GAS_SCRIPT_SOURCE } from '../data/config';
import type { SetupTab, SyncConfig } from '../types';

interface SetupModalProps {
  open: boolean;
  config: SyncConfig;
  lastSyncMs: number;
  totalGuides: number;
  onClose: () => void;
  onCopy: (text: string, msg: string) => void;
  onSaveConfig: (next: SyncConfig) => void;
}

export function SetupModal({
  open,
  config,
  lastSyncMs,
  totalGuides,
  onClose,
  onCopy,
  onSaveConfig,
}: SetupModalProps) {
  const [tab, setTab] = useState<SetupTab>('gas');
  const [gasUrl, setGasUrl] = useState(config.gasUrl);
  const [googleClientId, setGoogleClientId] = useState(config.googleClientId);

  useEffect(() => {
    if (open) {
      setGasUrl(config.gasUrl);
      setGoogleClientId(config.googleClientId);
    }
  }, [open, config]);

  if (!open) return null;

  const syncInfo = lastSyncMs
    ? `Last synced: ${new Date(lastSyncMs).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      })} (${totalGuides} PDFs)`
    : `Snapshot: ${totalGuides} PDFs`;

  const tabClass = (id: SetupTab) =>
    `pb-2.5 border-b-2 cursor-pointer whitespace-nowrap transition-colors ${
      tab === id
        ? 'border-teal-600 text-teal-700 dark:text-teal-400 font-semibold'
        : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/55 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-modal rounded-2xl border w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-up">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="setup-modal-title"
                className="font-display text-base font-bold leading-tight text-slate-900 dark:text-white"
              >
                6-Hour Auto-Sync &amp; Edit Guide
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Configure live dual-folder updates
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close setup modal"
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          <div
            className="flex border-b border-slate-200 dark:border-slate-800 gap-4 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar"
            role="tablist"
          >
            <button type="button" role="tab" aria-selected={tab === 'gas'} onClick={() => setTab('gas')} className={tabClass('gas')}>
              1. 6-Hr Live Feed
            </button>
            <button type="button" role="tab" aria-selected={tab === 'edit'} onClick={() => setTab('edit')} className={tabClass('edit')}>
              2. How to Edit Later
            </button>
            <button type="button" role="tab" aria-selected={tab === 'keys'} onClick={() => setTab('keys')} className={tabClass('keys')}>
              3. Google Sign-In
            </button>
          </div>

          {tab === 'gas' && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="gasUrlInput"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Apps Script Web App URL
                </label>
                <input
                  id="gasUrlInput"
                  type="url"
                  value={gasUrl}
                  onChange={(e) => setGasUrl(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Apps Script (both folders + 6-hour cache)
                  </span>
                  <button
                    type="button"
                    onClick={() => onCopy(GAS_SCRIPT_SOURCE, 'Apps Script copied')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                  >
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    Copy script
                  </button>
                </div>
                <pre className="code-box p-3 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono leading-relaxed overflow-x-auto">
                  {GAS_SCRIPT_SOURCE}
                </pre>
              </div>
            </div>
          )}

          {tab === 'edit' && (
            <div className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">Adding new PDFs</p>
                <p>
                  Drop files into either Drive folder (EMS GUIDES or Approaches). Once the Apps
                  Script URL is set, MedVault refreshes automatically every 6 hours with zero code
                  edits.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                <p className="font-semibold text-slate-900 dark:text-white">
                  Editing folder IDs or WhatsApp number
                </p>
                <p>
                  Update the folder IDs, Apps Script URL, Google Client ID, or WhatsApp number in{' '}
                  <code className="font-mono">src/data/config.ts</code> to change defaults across
                  the app.
                </p>
              </div>
            </div>
          )}

          {tab === 'keys' && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="googleClientIdInput"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Google OAuth Client ID (for live Google Account sign-in)
                </label>
                <input
                  id="googleClientIdInput"
                  type="text"
                  value={googleClientId}
                  onChange={(e) => setGoogleClientId(e.target.value)}
                  placeholder="1234567890-abc.apps.googleusercontent.com"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {syncInfo}
          </span>
          <button
            type="button"
            onClick={() =>
              onSaveConfig({
                gasUrl: gasUrl.trim(),
                googleClientId: googleClientId.trim(),
              })
            }
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            Save &amp; Sync Now
          </button>
        </div>
      </div>
    </div>
  );
}
