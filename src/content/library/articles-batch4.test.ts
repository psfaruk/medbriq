import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH4 } from "./articles-batch4";

describe("Health Library condition batch 4", () => {
  test("contains five distinct condition explainers", () => {
    expect(ARTICLES_BATCH4).toHaveLength(5);
    expect(new Set(ARTICLES_BATCH4.map((item) => item.slug)).size).toBe(5);
    expect(ARTICLES_BATCH4.every((item) => item.category === "medical-conditions")).toBe(true);
  });

  test("keeps every new item published with medical review still pending", () => {
    for (const item of ARTICLES_BATCH4) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("uses Bangladesh emergency guidance for time-critical cardiovascular topics", () => {
    const emergencySlugs = ["understanding-stroke", "understanding-heart-attack"];
    for (const slug of emergencySlugs) {
      const item = ARTICLES_BATCH4.find((entry) => entry.slug === slug);
      expect(item?.whenToSeekHelp.some((line) => line.includes("999"))).toBe(true);
    }
  });
});
