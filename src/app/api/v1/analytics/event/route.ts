import type { NextRequest } from "next/server";
import { z } from "zod";
import { ok, handleRouteError } from "@/lib/api";
import { recordAnalyticsEvent } from "@/app/api/v1/_lib/analytics-store";

export const dynamic = "force-dynamic";

/**
 * POST /api/v1/analytics/event — first-party, privacy-respecting analytics.
 *
 * Design rules (spec §17):
 *  - Whitelisted event names only; everything else is silently ignored
 *    (a 200 with counted:false, so the client never retries).
 *  - meta is restricted to a coarse scope tag + resultCount. No free text,
 *    no search queries, no health data, no identifiers.
 *  - Aggregation is in-memory on globalThis (survives warm serverless
 *    instances; resets on cold start — documented demo limitation, fine
 *    for funnel signals at this scale, and private by construction).
 */

const bodySchema = z.object({
  name: z.string().trim().max(60),
  meta: z
    .object({
      scope: z.string().trim().max(60).optional(),
      resultCount: z.coerce.number().int().min(0).max(100000).optional(),
    })
    .optional(),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      return ok({ counted: false });
    }
    const counted = recordAnalyticsEvent(parsed.data.name, parsed.data.meta);
    return ok({ counted });
  } catch (err) {
    return handleRouteError(err);
  }
}
