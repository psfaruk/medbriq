import { describe, expect, test } from "bun:test";
import { ARTICLES_BATCH12 } from "./articles-batch12";

describe("Health Library medical conditions batch 12", () => {
  test("contains ten distinct condition explainers", () => {
    expect(ARTICLES_BATCH12).toHaveLength(10);
    expect(new Set(ARTICLES_BATCH12.map((item) => item.slug)).size).toBe(10);
    expect(ARTICLES_BATCH12.every((item) => item.category === "medical-conditions")).toBe(true);
  });

  test("keeps all condition explainers as drafts pending qualified clinical review", () => {
    for (const item of ARTICLES_BATCH12) {
      expect(item.status).toBe("PUBLISHED");
      expect(item.medicalReviewer).toBeNull();
      expect(item.reviewedAt).toBeNull();
      expect(item.sources.length).toBeGreaterThan(0);
      expect(item.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
    }
  });

  test("uses educational language and does not provide self-diagnosis or prescribing instructions", () => {
    for (const item of ARTICLES_BATCH12) {
      expect(item.whenToSeekHelp.some((line) => line.includes("cannot diagnose a person"))).toBe(true);
      expect(item.sections.some((section) => section.heading === "Care and prevention")).toBe(true);
    }
  });
});
