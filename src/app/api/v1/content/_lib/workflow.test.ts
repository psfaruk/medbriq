import { describe, expect, test } from "bun:test";
import { transitionContentWorkflow } from "./workflow";
import type { ContentWorkflowState } from "./publications";

const admin = { id: "admin-1", name: "Content Editor", role: "ADMIN" };
const doctor = { id: "doctor-1", name: "Verified Doctor", role: "DOCTOR", registrationNumber: "REG-123" };
const at = "2026-12-01T00:00:00.000Z";

describe("content editorial workflow", () => {
  test("requires ordered editor and medical review before approval", () => {
    const editor = transitionContentWorkflow(null, "submit_for_editor_review", admin, at);
    expect(editor.status).toBe("EDITOR_REVIEW");
    const medical = transitionContentWorkflow(editor, "request_medical_review", admin, at);
    expect(medical.status).toBe("MEDICAL_REVIEW");
    const approved = transitionContentWorkflow(medical, "medical_approve", doctor, at);
    expect(approved.status).toBe("APPROVED");
    expect(approved.medicalReviewer?.registrationNumber).toBe("REG-123");
    expect(approved.history).toHaveLength(3);
  });

  test("does not allow an admin to impersonate a medical reviewer", () => {
    const medical = transitionContentWorkflow(
      transitionContentWorkflow(null, "submit_for_editor_review", admin, at),
      "request_medical_review", admin, at
    );
    expect(() => transitionContentWorkflow(medical, "medical_approve", admin, at)).toThrow();
  });

  test("allows a doctor to request editorial changes", () => {
    const editor = transitionContentWorkflow(null, "submit_for_editor_review", admin, at);
    const medical = transitionContentWorkflow(editor, "request_medical_review", admin, at);
    const changes = transitionContentWorkflow(medical, "medical_request_changes", doctor, at, "Please clarify source.");
    expect(changes.status).toBe("EDITOR_REVIEW");
    expect(changes.history.at(-1)?.note).toBe("Please clarify source.");
  });

  test("rejects skipping editorial review", () => {
    expect(() => transitionContentWorkflow(null, "request_medical_review", admin, at)).toThrow();
  });

  test("rejects unregistered doctors", () => {
    const editor = transitionContentWorkflow(null, "submit_for_editor_review", admin, at);
    const medical = transitionContentWorkflow(editor, "request_medical_review", admin, at);
    expect(() => transitionContentWorkflow(medical, "medical_approve", { id: "d", name: "Doctor", role: "DOCTOR" }, at)).toThrow();
  });

  test("bounds retained history", () => {
    let state: ContentWorkflowState | null = null;
    state = transitionContentWorkflow(state, "submit_for_editor_review", admin, at);
    expect(state.history.length).toBeLessThanOrEqual(30);
  });
});
