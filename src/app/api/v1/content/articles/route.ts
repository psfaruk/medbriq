import type { NextRequest } from "next/server";
import { ok, fail, handleRouteError } from "@/lib/api";
import { publicCacheHeaders } from "@/lib/cache";
import { ARTICLE_CATEGORIES, MEDICAL_DISCLAIMER } from "@/content";
import {
  publicArticle,
  publicArticles,
  publishedSlugsFor,
} from "../_lib/publications";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/content/articles — public Health Library article listing.
 *   ?category=slug  → filter to one category
 *   ?slug=slug      → single full article (404 when not published)
 *
 * Publication filtering is server-side (spec §13): DRAFT / EDITOR_REVIEW /
 * MEDICAL_REVIEW / APPROVED items are never served here.
 */
export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");
    if (slug) {
      const article = await publicArticle(slug);
      if (!article) {
        return fail("Article not found.", 404, "NOT_FOUND");
      }
      const published = await publishedSlugsFor(article);
      const related = article.relatedSlugs
        .map((s) => s)
        .filter((s) => published.has(s));
      return ok(
        {
          article,
          relatedSlugs: related,
          disclaimer: MEDICAL_DISCLAIMER,
        },
        { headers: publicCacheHeaders(120) }
      );
    }

    const params = request.nextUrl.searchParams;
    const category = params.get("category");
    const query = (params.get("q") ?? "").trim().toLocaleLowerCase();
    const pageParam = params.get("page");
    const limitParam = params.get("limit");
    const items = await publicArticles();
    const filtered = items.filter((item) => {
      if (category && item.category !== category) return false;
      if (!query) return true;
      return [item.title, item.titleBn ?? "", item.summary, item.category]
        .some((value) => value.toLocaleLowerCase().includes(query));
    });

    // Backward-compatible: no page parameter keeps the legacy complete list.
    // New clients can request bounded pages for large catalogues.
    if (pageParam !== null || limitParam !== null) {
      const requestedPage = Number.parseInt(pageParam ?? "1", 10);
      const requestedLimit = Number.parseInt(limitParam ?? "24", 10);
      const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
      const limit = Number.isFinite(requestedLimit)
        ? Math.min(60, Math.max(1, requestedLimit))
        : 24;
      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      // Keep page metadata and offsets consistent when a client requests a
      // page beyond the final result page (including an empty catalogue).
      const normalizedPage = Math.min(page, totalPages);
      const start = (normalizedPage - 1) * limit;
      return ok(
        {
          items: filtered.slice(start, start + limit),
          categories: ARTICLE_CATEGORIES,
          pagination: {
            page: normalizedPage,
            limit,
            total,
            totalPages,
            hasNextPage: normalizedPage < totalPages,
            hasPreviousPage: normalizedPage > 1 && total > 0,
          },
          disclaimer: MEDICAL_DISCLAIMER,
        },
        { headers: publicCacheHeaders(120) }
      );
    }

    return ok(
      {
        items: filtered,
        categories: ARTICLE_CATEGORIES,
        disclaimer: MEDICAL_DISCLAIMER,
      },
      { headers: publicCacheHeaders(120) }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
