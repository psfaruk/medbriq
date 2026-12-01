import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH10 } from "./articles-batch10";

describe("Health Library care-processes batch 10", () => {
  test("contains ten distinct care-process explainers", () => {
    expect(ARTICLES_BATCH10).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH10.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH10.every((item) => item.category === "care-processes")).toBe(true);
  });

  test("keeps every care-process guide published with medical review still pending", () => {
    for (const item of ARTICLES_BATCH10) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("does not present local policy as universal legal or clinical advice", () => {
    for (const item of ARTICLES_BATCH10) {
      expect(item.whenToSeekHelp.some((line) => line.includes("local procedures"))).toBe(true);
      expect(item.sections.length).toBeGreaterThanOrEqual(4);
    }
  });
});
