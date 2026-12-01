import type { ContentStatus } from "@/content";
import type { ContentWorkflowActor, ContentWorkflowState } from "./publications";

export type ContentWorkflowAction =
  | "submit_for_editor_review"
  | "request_medical_review"
  | "medical_approve"
  | "medical_request_changes";

export function transitionContentWorkflow(
  current: ContentWorkflowState | null,
  action: ContentWorkflowAction,
  actor: ContentWorkflowActor & { registrationNumber?: string },
  at: string,
  note?: string,
  initialStatus: ContentStatus = "DRAFT"
): ContentWorkflowState {
  const from: ContentStatus = current?.status ?? initialStatus;
  let to: ContentStatus;
  let editorReviewer = current?.editorReviewer;
  let medicalReviewer = current?.medicalReviewer;

  if (action === "submit_for_editor_review") {
    if (from !== "DRAFT") throw new Error("Only draft content can enter editorial review.");
    if (actor.role !== "ADMIN") throw new Error("Admin access is required for editorial submission.");
    to = "EDITOR_REVIEW";
    editorReviewer = { id: actor.id, name: actor.name, role: actor.role };
  } else if (action === "request_medical_review") {
    if (from !== "EDITOR_REVIEW") throw new Error("Editorial review must be completed first.");
    if (actor.role !== "ADMIN") throw new Error("Admin access is required to request medical review.");
    to = "MEDICAL_REVIEW";
  } else {
    if (from !== "MEDICAL_REVIEW") throw new Error("Content is not awaiting medical review.");
    if (actor.role !== "DOCTOR" || !actor.registrationNumber?.trim()) {
      throw new Error("A verified doctor profile with a registration number is required.");
    }
    to = action === "medical_approve" ? "APPROVED" : "EDITOR_REVIEW";
    medicalReviewer = {
      id: actor.id,
      name: actor.name,
      role: actor.role,
      registrationNumber: actor.registrationNumber.trim(),
      reviewedAt: at,
      decision: action === "medical_approve" ? "approve" : "request_changes",
    };
  }

  return {
    status: to,
    ...(editorReviewer ? { editorReviewer } : {}),
    ...(medicalReviewer ? { medicalReviewer } : {}),
    history: [
      ...(current?.history ?? []),
      { from, to, action, actorId: actor.id, actorName: actor.name, at, ...(note ? { note } : {}) },
    ].slice(-30),
    updatedAt: at,
  };
}
