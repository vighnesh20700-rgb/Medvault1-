export interface KeyEventLike {
  key: string;
  code?: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
}

export type CaptureShortcutReason = 'screenshot' | 'print' | 'save' | 'source' | null;

export function getCaptureShortcutReason(e: KeyEventLike): CaptureShortcutReason {
  const key = (e.key || '').toLowerCase();
  const code = (e.code || '').toLowerCase();
  const mod = Boolean(e.ctrlKey || e.metaKey);
  const shift = Boolean(e.shiftKey);

  // PrintScreen key (Windows / Linux)
  if (key === 'printscreen' || code === 'printscreen') {
    return 'screenshot';
  }

  // macOS screenshot combos (Cmd+Shift+3 / 4 / 5 / 6)
  if (e.metaKey && shift && ['3', '4', '5', '6'].includes(key)) {
    return 'screenshot';
  }

  // Windows / ChromeOS / browser capture shortcuts (Ctrl/Cmd+Shift+S, Meta+Shift+S)
  if (mod && shift && key === 's') {
    return 'screenshot';
  }

  // Print
  if (mod && key === 'p') {
    return 'print';
  }

  // Save page
  if (mod && !shift && key === 's') {
    return 'save';
  }

  // View source
  if (mod && !shift && key === 'u') {
    return 'source';
  }

  return null;
}
