import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH6 } from "./articles-batch6";

describe("Health Library medical tests batch 6", () => {
  test("contains nine distinct laboratory and cardiac test explainers", () => {
    expect(ARTICLES_BATCH6).toHaveLength(9);
    expect(new Set(ARTICLES_BATCH6.map((item) => item.slug)).size).toBe(9);
    expect(ARTICLES_BATCH6.every((item) => item.category === "medical-tests")).toBe(true);
  });

  test("keeps all entries published with medical review still pending", () => {
    for (const item of ARTICLES_BATCH6) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("includes preparation and result-interpretation safeguards", () => {
    for (const item of ARTICLES_BATCH6) {
      expect(item.sections.some((section) => section.heading === "Preparation")).toBe(true);
      expect(item.sections.some((section) => section.heading === "Understanding the limitations")).toBe(true);
      expect(item.whenToSeekHelp.some((line) => line.includes("do not use a single result"))).toBe(true);
    }
  });
});
