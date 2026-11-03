// Tiny in-memory cache of the last good response per key.
//
// Chart endpoints compute their data from upstream reads; when the upstream
// blips (RPC queue saturation, brief reload), we'd rather serve the previous
// answer marked stale than return a 502 that blanks the chart.
//
// Pure in-memory, no dependencies — safe on any runtime.

import { CORS_HEADERS } from "@/lib/api/cors";

export interface StaleEntry {
  body: string;
  contentType: string;
  cachedAt: number;
}

const store = new Map<string, StaleEntry>();

/** Remember a good response for `key`. */
export function rememberGood(key: string, body: string, contentType = "application/json"): void {
  store.set(key, { body, contentType, cachedAt: Date.now() });
}

/** Last good response for `key` that is at most `maxAgeMs` old, if any. */
export function lastGood(key: string, maxAgeMs: number): StaleEntry | null {
  const e = store.get(key);
  if (!e) return null;
  if (Date.now() - e.cachedAt > maxAgeMs) return null;
  return e;
}

/** Build the stale-fallback response: real data, marked as not fresh. */
export function staleResponse(entry: StaleEntry): Response {
  return new Response(entry.body, {
    status: 200,
    headers: {
      "Content-Type": entry.contentType,
      "Cache-Control": "no-store",
      "X-Stale-Data": "1",
      ...CORS_HEADERS,
    },
  });
}
