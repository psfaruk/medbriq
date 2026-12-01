import { describe, expect, test } from "bun:test";
import { SYMPTOM_GUIDES_BATCH9 } from "./symptoms-batch9";

describe("Health Library symptom batch 9", () => {
  test("contains seven distinct symptom guides", () => {
    expect(SYMPTOM_GUIDES_BATCH9).toHaveLength(7);
    expect(new Set(SYMPTOM_GUIDES_BATCH9.map((item) => item.slug)).size).toBe(7);
  });

  test("keeps all guides published with medical review still pending", () => {
    for (const item of SYMPTOM_GUIDES_BATCH9) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("includes assessment guidance and urgent warning signs", () => {
    for (const item of SYMPTOM_GUIDES_BATCH9) {
      expect(item.whenToSeekAssessment.length).toBeGreaterThan(0);
      expect(item.redFlags.length).toBeGreaterThan(0);
    }
  });
});
