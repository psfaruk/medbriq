import type { NextRequest } from "next/server";
import { ok, fail, handleRouteError } from "@/lib/api";
import { publicCacheHeaders } from "@/lib/cache";
import { MEDICAL_DISCLAIMER } from "@/content";
import { matchesSearchTerms } from "../_lib/search";
import { articlePageWindow } from "../_lib/pagination";
import {
  publicEquipment,
  publicEquipmentSummaries,
} from "../_lib/publications";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/content/equipment — public medical-equipment education.
 *   ?slug=slug → single full guide (404 when not published)
 * Educational only: no brands, no products, no efficacy claims.
 */
export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const guide = await publicEquipment(slug);
      if (!guide) {
        return fail("Equipment guide not found.", 404, "NOT_FOUND");
      }
      return ok(
        { guide, disclaimer: MEDICAL_DISCLAIMER },
        { headers: publicCacheHeaders(120) }
      );
    }
    const items = await publicEquipmentSummaries();
    const params = request.nextUrl.searchParams;
    const query = (params.get("q") ?? "").trim();
    const searched = query
      ? items.filter((item) => matchesSearchTerms([
          item.name, item.nameBn ?? "", item.summary, item.summaryBn ?? "", item.category ?? "",
          ...item.aliases, ...item.aliasesBn, ...item.bodySystems, ...item.specialties,
        ], query))
      : items;
    const categoryCounts = Object.fromEntries(
      ["Monitoring and Basic Equipment", "Diagnostic and Imaging Equipment", "Treatment and Life-Support Equipment"]
        .map((category) => [category, searched.filter((item) => item.category === category).length])
    );
    const category = params.get("category");
    const filtered = category ? searched.filter((item) => item.category === category) : searched;
    if (params.has("page") || params.has("limit")) {
      const window = articlePageWindow(params.get("page"), params.get("limit"), filtered.length);
      return ok({
        items: filtered.slice(window.start, window.end),
        total: filtered.length,
        searchTotal: searched.length,
        categoryCounts,
        pagination: window.pagination,
        disclaimer: MEDICAL_DISCLAIMER,
      }, { headers: publicCacheHeaders(120) });
    }
    return ok(
      { items: filtered, total: filtered.length, searchTotal: searched.length, categoryCounts, disclaimer: MEDICAL_DISCLAIMER },
      { headers: publicCacheHeaders(120) }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
