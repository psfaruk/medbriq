/**
 * First-party, privacy-respecting analytics store (in-memory on globalThis).
 * Kept outside `route.ts` so Next.js App Router route handlers only export
 * valid HTTP method handlers and route segment configs.
 */

export const ALLOWED_ANALYTICS_EVENTS = new Set([
  "page_view",
  "doctor_search",
  "hospital_search",
  "profile_view_doctor",
  "profile_view_hospital",
  "article_view",
  "symptom_view",
  "equipment_view",
  "cta_click",
  "registration_start",
  "registration_complete",
  "booking_start",
  "booking_confirmed",
]);

export type AnalyticsCounter = {
  name: string;
  count: number;
  lastAt: string;
};

type Agg = Map<string, AnalyticsCounter>;

const globalForAnalytics = globalThis as unknown as {
  __fmdAnalytics: Agg | undefined;
};

const agg: Agg = (globalForAnalytics.__fmdAnalytics ??= new Map());

/** Cap on distinct counter keys — unauthenticated endpoint, bounded memory. */
const MAX_AGG_KEYS = 500;

/** Record a whitelisted analytics event. Returns whether it was counted. */
export function recordAnalyticsEvent(
  name: string,
  meta?: { scope?: string; resultCount?: number }
): boolean {
  if (!ALLOWED_ANALYTICS_EVENTS.has(name)) {
    return false;
  }
  // Only page_view keeps scope detail (view name); searches store just
  // the event + result count — never the query itself.
  const key = name === "page_view" && meta?.scope ? `${name}|${meta.scope}` : name;
  const existing = agg.get(key);
  // Bounded cardinality: the endpoint is unauthenticated by design, so an
  // attacker spamming distinct scopes must not grow the map unboundedly —
  // new keys beyond MAX_KEYS are ignored (counted as the bare event name).
  if (!existing && agg.size >= MAX_AGG_KEYS && name === "page_view" && meta?.scope) {
    const base = agg.get(name);
    agg.set(name, {
      name,
      count: (base?.count ?? 0) + 1,
      lastAt: new Date().toISOString(),
    });
    return true;
  }
  if (!existing && agg.size >= MAX_AGG_KEYS) {
    return false;
  }
  agg.set(key, {
    name: key,
    count: (existing?.count ?? 0) + 1,
    lastAt: new Date().toISOString(),
  });
  return true;
}

/** Aggregate snapshot (consumed by the admin analytics endpoint). */
export function analyticsSnapshot(): AnalyticsCounter[] {
  return [...agg.values()].sort((a, b) => b.count - a.count);
}
