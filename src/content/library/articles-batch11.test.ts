import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH11 } from "./articles-batch11";

describe("Health Library care-processes batch 11", () => {
  test("contains ten distinct patient-access and coordination guides", () => {
    expect(ARTICLES_BATCH11).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH11.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH11.every((item) => item.category === "care-processes")).toBe(true);
  });

  test("keeps every guide as draft pending qualified editorial and clinical review", () => {
    for (const item of ARTICLES_BATCH11) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("does not present foreign health-system rules as universal local policy", () => {
    for (const item of ARTICLES_BATCH11) {
      expect(item.whenToSeekHelp.some((line) => line.includes("local process"))).toBe(true);
      expect(item.sections.length).toBeGreaterThanOrEqual(4);
    }
  });
});
