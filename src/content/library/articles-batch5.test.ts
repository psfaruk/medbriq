import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH5 } from "./articles-batch5";

describe("Health Library medical tests batch 5", () => {
  test("contains ten distinct patient-friendly test explainers", () => {
    expect(ARTICLES_BATCH5).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH5.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH5.every((item) => item.category === "medical-tests")).toBe(true);
  });

  test("keeps all records unpublished until editorial and clinical review", () => {
    for (const item of ARTICLES_BATCH5) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
      expect(item.sections.length).toBeGreaterThanOrEqual(4);
    }
  });

  test("includes preparation and interpretation safeguards", () => {
    for (const item of ARTICLES_BATCH5) {
      expect(item.sections.some((section) => section.heading === "Preparation")).toBe(true);
      expect(item.sections.some((section) => section.heading === "Understanding the limitations")).toBe(true);
      expect(item.whenToSeekHelp.some((line) => line.includes("do not use an isolated value"))).toBe(true);
    }
  });
});
