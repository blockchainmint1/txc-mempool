import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { TXC_API_BASE } from "@/lib/txc/network";

/**
 * Omni property registry, as tracked by our indexer.
 *
 * The OP_RETURN payload of an Omni transaction carries only a property id and
 * a raw 64-bit amount. Whether that amount has eight implied decimals depends
 * on the property's creation record, which the indexer stores and publishes
 * at /address/_tokens. This hook caches that list (about 5 KB) so the
 * transaction view can show "100 TSD" instead of "10000000000".
 *
 * Freshness policy: the query is enabled only when a transaction carries an
 * Omni payload. The registry stays fresh for ten minutes after a successful
 * fetch; a later mount refreshes stale data in the background while the
 * cached map keeps rendering. A full page reload starts a new cache. An open
 * view does not refresh on its own, so when the caller passes property ids
 * the loaded map lacks, the hook refetches once a minute until a response
 * includes them (an id the indexer has not scanned yet stays unknown and
 * keeps the once-a-minute check running while the view is open).
 *
 * Failure is non-fatal: callers fall back to the raw integer and say so.
 */

/**
 * idle     – no Omni payload on this page, nothing requested
 * loading  – first request in flight, no data yet
 * ready    – data present and the latest request succeeded
 * stale    – data present but the latest refresh failed
 * error    – no data and the request failed
 */
export type OmniRegistryStatus = "idle" | "loading" | "ready" | "stale" | "error";

const MISSING_ID_REFETCH_MIN_INTERVAL_MS = 60 * 1000;

export interface OmniProperty {
  id: number;
  name: string;
  divisible: boolean;
  managed: boolean;
  ecosystem: number;
  holders: number;
}

interface RegistryResponse {
  omni_height: number;
  indexed_tip: number;
  synced: boolean;
  properties: OmniProperty[];
}

export type OmniPropertyMap = Map<number, OmniProperty>;

export function useOmniProperties(enabled = true, wantedIds: readonly number[] = []) {
  const query = useQuery({
    enabled,
    queryKey: ["mempool", "omni-properties"],
    queryFn: async (): Promise<OmniPropertyMap> => {
      const r = await fetch(`${TXC_API_BASE}/address/_tokens`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = (await r.json()) as RegistryResponse;
      const map: OmniPropertyMap = new Map();
      for (const p of d.properties ?? []) map.set(p.id, p);
      return map;
    },
    // New properties appear only when a token is issued. Mounts within this
    // window reuse the cached map; the effect below handles ids it lacks.
    staleTime: 10 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const { data, dataUpdatedAt, errorUpdatedAt, isFetching, isError, refetch } = query;

  const status: OmniRegistryStatus = !enabled
    ? "idle"
    : !data
      ? isError
        ? "error"
        : "loading"
      : isError
        ? "stale"
        : "ready";

  // While the page shows a property id the loaded map lacks, refetch once a
  // minute (measured from the last attempt, successful or not) until a
  // response includes it. An open view never refreshes otherwise, and a
  // failing refresh cannot re-trigger itself faster than this.
  const wantedKey = wantedIds.join(",");
  useEffect(() => {
    if (!enabled || !data || isFetching) return;
    const missing = wantedKey !== "" && wantedKey.split(",").some((s) => !data.has(Number(s)));
    if (!missing) return;
    const lastAttempt = Math.max(dataUpdatedAt, errorUpdatedAt);
    const wait = Math.max(0, MISSING_ID_REFETCH_MIN_INTERVAL_MS - (Date.now() - lastAttempt));
    const t = setTimeout(() => {
      void refetch();
    }, wait);
    return () => clearTimeout(t);
  }, [enabled, data, isFetching, dataUpdatedAt, errorUpdatedAt, refetch, wantedKey]);

  return { ...query, status };
}
