import { describe, expect, test } from "bun:test";
import { EQUIPMENT_GUIDES_BATCH4 } from "./equipment-batch4";

describe("Health Library equipment batch 4", () => {
  test("contains ten distinct equipment explainers", () => {
    expect(EQUIPMENT_GUIDES_BATCH4).toHaveLength(10);
    expect(new Set(EQUIPMENT_GUIDES_BATCH4.map((item) => item.slug)).size).toBe(10);
  });

  test("keeps all equipment explainers published with medical review still pending", () => {
    for (const item of EQUIPMENT_GUIDES_BATCH4) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("includes limitations, safe-use boundaries and professional escalation", () => {
    for (const item of EQUIPMENT_GUIDES_BATCH4) {
      expect(item.limitations.length).toBeGreaterThan(0);
      expect(item.safeUse.length).toBeGreaterThan(0);
      expect(item.whenProfessionalHelp.length).toBeGreaterThan(0);
    }
  });
});
