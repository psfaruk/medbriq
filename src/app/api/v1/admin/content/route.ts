import { ok, fail, handleRouteError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { CONTENT_STATUSES, CONTENT_AUTHOR } from "@/content";
import { adminContentList } from "../../content/_lib/publications";

export const dynamic = "force-dynamic";

/**
 * GET /api/v1/admin/content — the admin Content Management overview.
 * Lists every content item (all collections) with workflow status,
 * medical-review state and publication override. Admin-only.
 */
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return fail("Sign in required.", 401, "UNAUTHORIZED");
    }
    if (user.role !== ROLES.ADMIN) {
      return fail("Admin access required.", 403, "FORBIDDEN");
    }
    const items = await adminContentList();
    const byStatus = Object.fromEntries(
      CONTENT_STATUSES.map((s) => [s, items.filter((i) => i.status === s).length])
    );
    return ok({
      items,
      byStatus,
      workflow: CONTENT_STATUSES,
      author: CONTENT_AUTHOR,
      policy:
        "Editorial and medical review stages are persisted with reviewer identity and audit history. Only verified doctors with a registered profile can record medical review. Public serving additionally requires the source module to be marked PUBLISHED; overrides cannot bypass review.",
    });
  } catch (err) {
    return handleRouteError(err);
  }
}
