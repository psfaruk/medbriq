import type { NextRequest } from "next/server";
import { ok, fail, handleRouteError } from "@/lib/api";
import { publicCacheHeaders } from "@/lib/cache";
import { MEDICAL_DISCLAIMER } from "@/content";
import { matchesSearchTerms } from "../_lib/search";
import { articlePageWindow } from "../_lib/pagination";
import { publicSymptom, publicSymptomSummaries } from "../_lib/publications";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/content/symptoms — public symptom-guide education.
 *   ?slug=slug → single full guide (404 when not published)
 * Educational only: the API response carries the standing disclaimer and
 * the guides themselves never diagnose.
 */
export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const guide = await publicSymptom(slug);
      if (!guide) {
        return fail("Symptom guide not found.", 404, "NOT_FOUND");
      }
      return ok(
        { guide, disclaimer: MEDICAL_DISCLAIMER },
        { headers: publicCacheHeaders(120) }
      );
    }
    const items = await publicSymptomSummaries();
    const params = request.nextUrl.searchParams;
    const query = (params.get("q") ?? "").trim();
    const searched = query
      ? items.filter((item) => matchesSearchTerms([
          item.title, item.titleBn ?? "", item.summary, item.summaryBn ?? "", item.category ?? "",
          ...item.aliases, ...item.aliasesBn, ...item.bodySystems, ...item.specialties,
        ], query))
      : items;
    const categoryCounts = Object.fromEntries(
      ["General Symptoms", "Respiratory and Heart Symptoms", "Digestive Symptoms", "Other Important Symptoms"]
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
