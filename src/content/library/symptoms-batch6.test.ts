import { describe, expect, test } from "bun:test";
import { SYMPTOM_GUIDES_BATCH6 } from "./symptoms-batch6";

describe("Health Library symptom batch 6", () => {
  test("contains ten distinct symptom guides", () => {
    expect(SYMPTOM_GUIDES_BATCH6).toHaveLength(10);
    expect(new Set(SYMPTOM_GUIDES_BATCH6.map((item) => item.slug)).size).toBe(10);
  });

  test("keeps all symptom guides published with medical review still pending", () => {
    for (const item of SYMPTOM_GUIDES_BATCH6) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("provides assessment guidance and urgent warning signs", () => {
    for (const item of SYMPTOM_GUIDES_BATCH6) {
      expect(item.whenToSeekAssessment.length).toBeGreaterThan(0);
      expect(item.redFlags.length).toBeGreaterThan(0);
    }
  });
});
