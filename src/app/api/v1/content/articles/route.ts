import type { NextRequest } from "next/server";
import { ok, fail, handleRouteError } from "@/lib/api";
import { publicCacheHeaders } from "@/lib/cache";
import { articlePageWindow } from "../_lib/pagination";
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
    const requestedSlugs = params.get("slugs");
    if (requestedSlugs !== null) {
      // Related-content lookup is deliberately bounded and publication-aware.
      const slugs = [...new Set(
        requestedSlugs
          .split(",")
          .map((value) => value.trim())
          .filter((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
      )].slice(0, 6);
      const publishedItems = await publicArticles();
      const bySlug = new Map(publishedItems.map((item) => [item.slug, item]));
      return ok(
        {
          items: slugs
            .map((requestedSlug) => bySlug.get(requestedSlug))
            .filter((item): item is (typeof publishedItems)[number] => !!item),
          disclaimer: MEDICAL_DISCLAIMER,
        },
        { headers: publicCacheHeaders(120) }
      );
    }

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
      const window = articlePageWindow(pageParam, limitParam, filtered.length);
      return ok(
        {
          items: filtered.slice(window.start, window.end),
          categories: ARTICLE_CATEGORIES,
          pagination: window.pagination,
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
