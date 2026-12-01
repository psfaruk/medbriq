import { ok, handleRouteError } from "@/lib/api";
import { publicCacheHeaders } from "@/lib/cache";
import {
  publicArticles,
  publicEquipmentSummaries,
  publicSymptomSummaries,
} from "../_lib/publications";
import { calculateHealthLibraryProgress } from "../_lib/catalogue-progress";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/content/stats
 * Counts only records that pass the public publication gate.
 * Drafts, review queues and admin overrides are never represented as public progress.
 */
export async function GET() {
  try {
    const [articles, symptoms, equipment] = await Promise.all([
      publicArticles(),
      publicSymptomSummaries(),
      publicEquipmentSummaries(),
    ]);
    return ok(
      calculateHealthLibraryProgress({ articles, symptoms, equipment }),
      { headers: publicCacheHeaders(60) }
    );
  } catch (error) {
    return handleRouteError(error);
  }
}
