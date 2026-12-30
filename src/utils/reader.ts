export const READER_MIN_ZOOM = 0.5;
export const READER_MAX_ZOOM = 2.5;
export const READER_ZOOM_STEP = 0.2;

const DRIVE_ID_PATTERN = /^[a-zA-Z0-9_-]{10,80}$/;

export function isValidDriveFileId(id: string): boolean {
  return DRIVE_ID_PATTERN.test(id.trim());
}

export function buildPdfProxyUrl(id: string): string {
  return `/api/pdf/${encodeURIComponent(id.trim())}`;
}

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) return 1;
  return Math.min(READER_MAX_ZOOM, Math.max(READER_MIN_ZOOM, Math.round(zoom * 100) / 100));
}

export function stepZoom(currentZoom: number, delta: number): number {
  return clampZoom(currentZoom + delta);
}

export function clampPage(page: number, totalPages: number): number {
  if (!Number.isFinite(totalPages) || totalPages < 1) return 1;
  if (!Number.isFinite(page)) return 1;
  return Math.min(Math.floor(totalPages), Math.max(1, Math.floor(page)));
}

export function parsePageInput(raw: string, totalPages: number, fallback: number): number {
  const trimmed = raw.trim();
  if (!trimmed) return clampPage(fallback, totalPages);
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) return clampPage(fallback, totalPages);
  return clampPage(parsed, totalPages);
}

export function computeFitWidthScale(
  containerWidth: number,
  pageWidth: number,
  paddingPx = 32
): number {
  if (!Number.isFinite(containerWidth) || !Number.isFinite(pageWidth) || pageWidth <= 0) {
    return 1;
  }
  const available = Math.max(240, containerWidth - paddingPx);
  return clampZoom(available / pageWidth);
}

export function rotateNext(rotation: number): 0 | 90 | 180 | 270 {
  const normalized = (((Math.round(rotation / 90) * 90) % 360) + 360) % 360;
  return ((normalized + 90) % 360) as 0 | 90 | 180 | 270;
}

export function formatPageProgress(currentPage: number, totalPages: number): number {
  if (!Number.isFinite(totalPages) || totalPages <= 0) return 0;
  const clamped = clampPage(currentPage, totalPages);
  return Math.round((clamped / totalPages) * 100);
}

export const READER_MIN_BACKING_WIDTH = 1600;
export const READER_MAX_CANVAS_PIXELS = 16_000_000;

/**
 * Pick a sharp canvas pixel ratio across 1x desktops, 2x Retina displays, and 3x phones.
 * Uses at least 2x DPR so fine medical tables and flowcharts stay crisp.
 */
export function computeReaderDpr(devicePixelRatio: number, scale: number): number {
  const safeDpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 2;
  const safeScale = Number.isFinite(scale) && scale > 0 ? scale : 1;
  const target = Math.max(safeDpr, 2);
  if (safeScale >= 2.2) return Math.min(target, 2.25);
  if (safeScale >= 1.8) return Math.min(target, 2.5);
  return Math.min(target, 3);
}

/**
 * Compute exact backing canvas scale and pixel dimensions so PDF pages stay razor-sharp
 * on small mobile screens (minimum 1600px backing width for pinch-zoom clarity) while
 * capping extreme zoom bitmaps at 16 MP.
 */
export function computeOptimalRenderDimensions(
  baseWidth: number,
  baseHeight: number,
  visualScale: number,
  devicePixelRatio: number
): { targetW: number; targetH: number; renderScale: number } {
  const safeW = Number.isFinite(baseWidth) && baseWidth > 0 ? baseWidth : 612;
  const safeH = Number.isFinite(baseHeight) && baseHeight > 0 ? baseHeight : 792;
  const safeScale = Number.isFinite(visualScale) && visualScale > 0 ? visualScale : 1;

  const dpr = computeReaderDpr(devicePixelRatio, safeScale);
  const desiredScale = safeScale * dpr;
  const minWidthScale = READER_MIN_BACKING_WIDTH / safeW;
  let effectiveScale = Math.max(desiredScale, minWidthScale);

  const rawPixels = safeW * effectiveScale * (safeH * effectiveScale);
  if (rawPixels > READER_MAX_CANVAS_PIXELS) {
    effectiveScale *= Math.sqrt(READER_MAX_CANVAS_PIXELS / rawPixels);
  }

  return {
    targetW: Math.max(1, Math.round(safeW * effectiveScale)),
    targetH: Math.max(1, Math.round(safeH * effectiveScale)),
    renderScale: effectiveScale,
  };
}

/**
 * Returns true when a page is close enough to the active page to be rasterized.
 */
export function isPageInRenderWindow(
  pageNumber: number,
  activePage: number,
  radius = 2
): boolean {
  if (pageNumber < 1 || activePage < 1) return false;
  return Math.abs(pageNumber - activePage) <= Math.max(0, Math.floor(radius));
}

/**
 * Returns true when an already-rendered page canvas should stay in memory
 * before releasing its backing bitmap (hysteresis avoids scroll thrashing).
 */
export function shouldRetainCanvas(
  pageNumber: number,
  activePage: number,
  retainRadius = 4
): boolean {
  return isPageInRenderWindow(pageNumber, activePage, retainRadius);
}

export type ByteRangeResult = { start: number; end: number } | 'unsatisfiable' | null;

/**
 * Parse a single HTTP `Range: bytes=start-end` header against total byte length.
 */
export function parseByteRange(rangeHeader: string | undefined, totalLength: number): ByteRangeResult {
  if (!rangeHeader || !Number.isFinite(totalLength) || totalLength <= 0) return null;
  const trimmed = rangeHeader.trim();
  const match = /^bytes=(\d*)-(\d*)$/.exec(trimmed);
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (!rawStart && !rawEnd) return 'unsatisfiable';

  if (!rawStart) {
    const suffixLength = Number(rawEnd);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) return 'unsatisfiable';
    const start = Math.max(0, totalLength - suffixLength);
    return { start, end: totalLength - 1 };
  }

  const start = Number(rawStart);
  if (!Number.isFinite(start) || start < 0 || start >= totalLength) return 'unsatisfiable';

  if (!rawEnd) {
    return { start, end: totalLength - 1 };
  }

  const end = Math.min(totalLength - 1, Number(rawEnd));
  if (!Number.isFinite(end) || end < start) return 'unsatisfiable';
  return { start, end };
}

/**
 * Pick the page with the greatest visible intersection ratio (ties favor earlier page).
 */
export function selectMostVisiblePage(ratios: ReadonlyMap<number, number>): number | null {
  let bestPage: number | null = null;
  let bestRatio = 0;
  for (const [page, ratio] of ratios.entries()) {
    if (ratio > bestRatio || (ratio === bestRatio && ratio > 0 && bestPage !== null && page < bestPage)) {
      bestRatio = ratio;
      bestPage = page;
    }
  }
  return bestPage;
}
