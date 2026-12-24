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
 * Omni payload. Components mounting within ten minutes of the last fetch
 * reuse the cached map without a request; a mount after that refetches in
 * the background while the cached map keeps rendering. A full page reload
 * starts a new cache and fetches again. A token issued since the last fetch
 * therefore shows as "unknown property" for at most ten minutes.
 *
 * Failure is non-fatal: callers fall back to the raw integer and say so.
 */

export type OmniRegistryStatus = "idle" | "loading" | "ready" | "error";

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

export function useOmniProperties(enabled = true) {
  return useQuery({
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
    // New properties appear only when a token is issued; ten minutes bounds
    // how long a brand-new id can show as unknown.
    staleTime: 10 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
