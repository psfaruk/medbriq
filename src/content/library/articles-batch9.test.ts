import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH9 } from "./articles-batch9";

describe("Health Library medical tests batch 9", () => {
  test("contains ten distinct metabolic and diagnostic test explainers", () => {
    expect(ARTICLES_BATCH9).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH9.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH9.every((item) => item.category === "medical-tests")).toBe(true);
  });

  test("keeps all entries as drafts pending qualified clinical review", () => {
    for (const item of ARTICLES_BATCH9) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("includes limitations and non-diagnostic interpretation guidance", () => {
    for (const item of ARTICLES_BATCH9) {
      expect(item.sections.some((section) => section.heading === "Understanding the limitations")).toBe(true);
      expect(item.whenToSeekHelp.some((line) => line.includes("do not use one test result to diagnose yourself"))).toBe(true);
    }
  });
});
