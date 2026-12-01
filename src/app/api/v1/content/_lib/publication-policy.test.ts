import { describe, expect, test } from "bun:test";
import { canPublishContent, isPubliclyServed } from "./publication-policy";

describe("health library publication policy", () => {
  test("only the PUBLISHED workflow state is eligible for public serving", () => {
    for (const status of ["DRAFT", "EDITOR_REVIEW", "MEDICAL_REVIEW", "APPROVED"] as const) {
      expect(canPublishContent(status)).toBe(false);
      expect(isPubliclyServed(status, true)).toBe(false);
      expect(isPubliclyServed(status, undefined)).toBe(false);
    }
    expect(canPublishContent("PUBLISHED")).toBe(true);
  });

  test("an override can hide published content but cannot promote draft content", () => {
    expect(isPubliclyServed("PUBLISHED", undefined)).toBe(true);
    expect(isPubliclyServed("PUBLISHED", true)).toBe(true);
    expect(isPubliclyServed("PUBLISHED", false)).toBe(false);
    expect(isPubliclyServed("DRAFT", true)).toBe(false);
  });
});
