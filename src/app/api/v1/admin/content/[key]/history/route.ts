import type { NextRequest } from "next/server";
import { ok, fail, handleRouteError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { getStore } from "@/lib/data";
import { getContentWorkflowState, hasContentItem } from "../../../../content/_lib/publications";

export const dynamic = "force-dynamic";

/** GET /api/v1/admin/content/{collection:slug}/history — bounded review/audit trail. */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ key: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return fail("Sign in required.", 401, "UNAUTHORIZED");
    if (user.role !== ROLES.ADMIN) return fail("Admin access required.", 403, "FORBIDDEN");

    const { key } = await context.params;
    const match = /^(article|symptom|equipment):([a-z0-9-]+)$/.exec(key ?? "");
    if (!match) return fail("Invalid content key.", 400, "INVALID_KEY");
    const [, rawCollection, slug] = match;
    const collection = rawCollection as "article" | "symptom" | "equipment";
    if (!hasContentItem(collection, slug)) return fail("Content item not found.", 404, "CONTENT_NOT_FOUND");

    const [workflow, auditLogs] = await Promise.all([
      getContentWorkflowState(collection, slug),
      getStore().listAuditLogs(250),
    ]);
    return ok({
      key,
      workflowHistory: workflow?.history ?? [],
      auditLogs: auditLogs
        .filter((entry) => entry.entity === "HealthLibraryContent" && entry.entityId === key)
        .slice(0, 50),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
