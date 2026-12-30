export interface ReadingHistoryEntry {
  id: string;
  lastPage: number;
  numPages: number;
  openedAt: number;
}

const MAX_HISTORY_ENTRIES = 6;

export function sanitizeReadingHistory(raw: unknown): ReadingHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: ReadingHistoryEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const id = typeof rec.id === 'string' ? rec.id.trim() : '';
    const lastPage = Math.max(1, Math.floor(Number(rec.lastPage) || 1));
    const numPages = Math.max(0, Math.floor(Number(rec.numPages) || 0));
    const openedAt = Math.max(0, Number(rec.openedAt) || 0);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      lastPage: numPages > 0 ? Math.min(lastPage, numPages) : lastPage,
      numPages,
      openedAt,
    });
  }
  return out.sort((a, b) => b.openedAt - a.openedAt).slice(0, MAX_HISTORY_ENTRIES);
}

export function upsertReadingHistory(
  history: ReadingHistoryEntry[],
  entry: ReadingHistoryEntry
): ReadingHistoryEntry[] {
  const id = entry.id.trim();
  if (!id) return history;
  const numPages = Math.max(0, Math.floor(entry.numPages || 0));
  const rawPage = Math.max(1, Math.floor(entry.lastPage || 1));
  const normalized: ReadingHistoryEntry = {
    id,
    lastPage: numPages > 0 ? Math.min(rawPage, numPages) : rawPage,
    numPages,
    openedAt: entry.openedAt || Date.now(),
  };
  const rest = history.filter((item) => item.id !== id);
  return [normalized, ...rest].slice(0, MAX_HISTORY_ENTRIES);
}

export function getSavedPageForGuide(history: ReadingHistoryEntry[], id: string): number {
  const found = history.find((item) => item.id === id);
  return found && found.lastPage > 1 ? found.lastPage : 1;
}
