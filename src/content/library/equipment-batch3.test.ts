import { describe, expect, test } from "bun:test";
import { EQUIPMENT_GUIDES_BATCH3 } from "./equipment-batch3";

describe("Health Library equipment batch 3", () => {
  test("contains ten distinct medical equipment explainers", () => {
    expect(EQUIPMENT_GUIDES_BATCH3).toHaveLength(10);
    expect(new Set(EQUIPMENT_GUIDES_BATCH3.map((item) => item.slug)).size).toBe(10);
  });

  test("keeps all new equipment pages published with medical review still pending", () => {
    for (const item of EQUIPMENT_GUIDES_BATCH3) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("does not expose device operation or adjustment instructions", () => {
    for (const item of EQUIPMENT_GUIDES_BATCH3) {
      expect(item.safeUse.some((line) => line.includes("not an operating guide"))).toBe(true);
      expect(item.whenProfessionalHelp.some((line) => line.includes("rather than attempting to adjust"))).toBe(true);
    }
  });
});
