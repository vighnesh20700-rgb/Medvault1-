import { buildPdfProxyUrl, isValidDriveFileId } from './reader';

const MAX_CACHED_DOCS = 4;
const MAX_CACHED_BYTES = 28 * 1024 * 1024; // 28 MB

interface CacheEntry {
  data: ArrayBuffer;
  bytes: number;
}

const cache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<ArrayBuffer>>();
let cachedBytes = 0;

function evictFor(incomingBytes: number): void {
  while (
    cache.size >= MAX_CACHED_DOCS ||
    (cachedBytes + incomingBytes > MAX_CACHED_BYTES && cache.size > 0)
  ) {
    const oldestKey = cache.keys().next().value;
    if (!oldestKey) break;
    const oldest = cache.get(oldestKey);
    if (oldest) cachedBytes -= oldest.bytes;
    cache.delete(oldestKey);
  }
}

export function getCachedPdfBuffer(id: string): ArrayBuffer | null {
  const entry = cache.get(id);
  if (!entry) return null;
  // Refresh LRU order
  cache.delete(id);
  cache.set(id, entry);
  // Return a copy so transferring to the pdf.js worker never detaches the cached buffer
  return entry.data.slice(0);
}

function storePdfBuffer(id: string, data: ArrayBuffer): void {
  const bytes = data.byteLength;
  if (bytes === 0 || bytes > MAX_CACHED_BYTES / 2) return;
  const existing = cache.get(id);
  if (existing) {
    cachedBytes -= existing.bytes;
    cache.delete(id);
  }
  evictFor(bytes);
  cache.set(id, { data, bytes });
  cachedBytes += bytes;
}

export async function fetchPdfBuffer(
  id: string,
  onProgress?: (pct: number) => void
): Promise<ArrayBuffer> {
  const hit = getCachedPdfBuffer(id);
  if (hit) {
    onProgress?.(100);
    return hit;
  }

  let pending = inFlight.get(id);
  if (!pending) {
    pending = (async () => {
      const response = await fetch(buildPdfProxyUrl(id), {
        credentials: 'same-origin',
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentLength = Number(response.headers.get('content-length') || '0');
      if (response.body && typeof response.body.getReader === 'function' && contentLength > 0) {
        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.byteLength;
            onProgress?.(Math.min(95, Math.max(15, Math.round((received / contentLength) * 100))));
          }
        }
        const merged = new Uint8Array(received);
        let offset = 0;
        for (const chunk of chunks) {
          merged.set(chunk, offset);
          offset += chunk.byteLength;
        }
        storePdfBuffer(id, merged.buffer);
        onProgress?.(100);
        return merged.buffer;
      }

      const buf = await response.arrayBuffer();
      storePdfBuffer(id, buf);
      onProgress?.(100);
      return buf;
    })().finally(() => {
      inFlight.delete(id);
    });
    inFlight.set(id, pending);
  }

  const shared = await pending;
  // Always return a detached copy for pdf.js worker transfer safety
  return shared.slice(0);
}

/**
 * Warm the in-memory PDF cache silently (e.g. on pointer-down before click completes).
 */
export function prefetchPdfBuffer(id: string): void {
  const cleanId = id.trim();
  if (!isValidDriveFileId(cleanId)) return;
  if (cache.has(cleanId) || inFlight.has(cleanId)) return;
  void fetchPdfBuffer(cleanId).catch(() => {
    // Silent prefetch failure; real open shows error UI if needed
  });
}
