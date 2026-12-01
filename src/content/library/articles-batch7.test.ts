import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH7 } from "./articles-batch7";

describe("Health Library medical tests batch 7", () => {
  test("contains ten distinct test explainers in the medical-tests category", () => {
    expect(ARTICLES_BATCH7).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH7.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH7.every((item) => item.category === "medical-tests")).toBe(true);
  });

  test("keeps every new medical test published with medical review still pending", () => {
    for (const item of ARTICLES_BATCH7) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("does not present a single test as a self-diagnosis or treatment instruction", () => {
    for (const item of ARTICLES_BATCH7) {
      expect(item.whenToSeekHelp.some((line) => line.includes("do not use one test result to diagnose yourself"))).toBe(true);
      expect(item.sections.some((section) => section.heading === "Understanding the limitations")).toBe(true);
    }
  });
});
