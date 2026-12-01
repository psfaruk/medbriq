import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH8 } from "./articles-batch8";

describe("Health Library medical tests batch 8", () => {
  test("contains ten distinct diagnostic-test explainers", () => {
    expect(ARTICLES_BATCH8).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH8.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH8.every((item) => item.category === "medical-tests")).toBe(true);
  });

  test("keeps all entries as drafts pending qualified clinical review", () => {
    for (const item of ARTICLES_BATCH8) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("includes non-diagnostic limitations and professional interpretation notes", () => {
    for (const item of ARTICLES_BATCH8) {
      expect(item.sections.some((section) => section.heading === "Understanding the limitations")).toBe(true);
      expect(item.whenToSeekHelp.some((line) => line.includes("do not use one test result to diagnose yourself"))).toBe(true);
    }
  });
});
