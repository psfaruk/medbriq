import type { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail, handleRouteError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { getStore } from "@/lib/data";
import {
  canEnablePublication, getContentWorkflowState, getSourceContentStatus, hasContentItem,
  setContentWorkflowState, setPublicationOverride,
} from "../../../content/_lib/publications";
import { transitionContentWorkflow } from "../../../content/_lib/workflow";

export const dynamic = "force-dynamic";

const bodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("publish"), published: z.boolean() }),
  z.object({ action: z.literal("submit_for_editor_review") }),
  z.object({ action: z.literal("request_medical_review") }),
  z.object({
    action: z.literal("medical_review"),
    decision: z.enum(["approve", "request_changes"]),
    note: z.string().trim().max(1000).optional(),
  }),
]);

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ key: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return fail("Sign in required.", 401, "UNAUTHORIZED");

    const { key } = await context.params;
    const match = /^(article|symptom|equipment):([a-z0-9-]+)$/.exec(key ?? "");
    if (!match) return fail("Invalid content key.", 400, "INVALID_KEY");
    const [, collection, slug] = match;
    const typedCollection = collection as "article" | "symptom" | "equipment";
    if (!hasContentItem(typedCollection, slug)) {
      return fail("Content item not found.", 404, "CONTENT_NOT_FOUND");
    }

    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail("Invalid content workflow action.", 400, "INVALID_BODY");
    const action = parsed.data.action;
    const now = new Date().toISOString();
    const store = getStore();

    if (action === "publish") {
      if (user.role !== ROLES.ADMIN) return fail("Admin access required.", 403, "FORBIDDEN");
      const current = await getContentWorkflowState(typedCollection, slug);
      if (parsed.data.published && !canEnablePublication(typedCollection, slug)) {
        return fail("Source content must be marked PUBLISHED after review before public serving.", 409, "PUBLICATION_REVIEW_REQUIRED");
      }
      if (parsed.data.published && current && current.status !== "APPROVED" && current.status !== "PUBLISHED") {
        return fail("Editorial and verified medical review must be completed first.", 409, "WORKFLOW_APPROVAL_REQUIRED");
      }
      await setPublicationOverride(typedCollection, slug, parsed.data.published, user.id);
      if (parsed.data.published && current?.status === "APPROVED") {
        const next = {
          ...current,
          status: "PUBLISHED" as const,
          history: [...current.history, { from: "APPROVED" as const, to: "PUBLISHED" as const, action: "publish", actorId: user.id, actorName: user.name, at: now }].slice(-30),
          updatedAt: now,
        };
        await setContentWorkflowState(typedCollection, slug, next, user.id);
      }
      await store.createAuditLog({
        actorId: user.id, action: parsed.data.published ? "HEALTH_CONTENT_PUBLISHED" : "HEALTH_CONTENT_UNPUBLISHED",
        entity: "HealthLibraryContent", entityId: key,
        meta: JSON.stringify({ published: parsed.data.published, at: now }),
      });
      return ok({ key, published: parsed.data.published });
    }

    const isMedicalReview = parsed.data.action === "medical_review";
    if (isMedicalReview) {
      if (user.role !== ROLES.DOCTOR || user.verificationStatus !== "VERIFIED") {
        return fail("Only a verified doctor can record a medical review.", 403, "VERIFIED_DOCTOR_REQUIRED");
      }
    } else if (user.role !== ROLES.ADMIN) {
      return fail("Admin access required.", 403, "FORBIDDEN");
    }

    let registrationNumber: string | undefined;
    if (isMedicalReview) {
      const doctor = await store.getDoctorByUserId(user.id);
      if (!doctor || doctor.verificationStatus !== "VERIFIED" || !doctor.regNumber?.trim()) {
        return fail("A verified doctor profile and registration number are required.", 403, "VERIFIED_DOCTOR_REQUIRED");
      }
      registrationNumber = doctor.regNumber;
    }

    const current = await getContentWorkflowState(typedCollection, slug);
    const actor = {
      id: user.id, name: user.name, role: user.role,
      ...(registrationNumber ? { registrationNumber } : {}),
    };
    const transitionAction = parsed.data.action === "medical_review"
      ? (parsed.data.decision === "approve" ? "medical_approve" : "medical_request_changes")
      : parsed.data.action;
    const reviewNote = parsed.data.action === "medical_review" ? parsed.data.note : undefined;
    let next;
    try {
      next = transitionContentWorkflow(
        current, transitionAction,
        actor,
        now,
        reviewNote,
        getSourceContentStatus(typedCollection, slug) ?? "DRAFT"
      );
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Invalid workflow transition.", 409, "INVALID_WORKFLOW_TRANSITION");
    }

    await setContentWorkflowState(typedCollection, slug, next, user.id);
    await store.createAuditLog({
      actorId: user.id,
      action: `HEALTH_CONTENT_${action.toUpperCase()}`,
      entity: "HealthLibraryContent",
      entityId: key,
      meta: JSON.stringify({ from: current?.status ?? getSourceContentStatus(typedCollection, slug) ?? "DRAFT", to: next.status, note: reviewNote ?? null, at: now }),
    });
    return ok({ key, status: next.status, history: next.history });
  } catch (err) {
    return handleRouteError(err);
  }
}
