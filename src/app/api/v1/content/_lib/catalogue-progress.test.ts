import { describe, expect, test } from "bun:test";
import { calculateHealthLibraryProgress, HEALTH_LIBRARY_TARGETS } from "./catalogue-progress";

describe("Health Library catalogue progress", () => {
  test("uses the five agreed collection targets totalling 500", () => {
    expect(HEALTH_LIBRARY_TARGETS.reduce((sum, item) => sum + item.target, 0)).toBe(500);
  });

  test("counts only records in the matching public collection", () => {
    const result = calculateHealthLibraryProgress({
      articles: [
        { category: "medical-conditions" },
        { category: "medical-conditions" },
        { category: "medical-tests" },
        { category: "care-processes" },
        { category: "nutrition" },
      ],
      symptoms: [{}, {}],
      equipment: [{}],
    });
    expect(result.publishedTotal).toBe(7);
    expect(result.progressPercent).toBe(1);
    expect(result.collections.map((item) => item.published)).toEqual([2, 2, 1, 1, 1]);
  });

  test("caps progress at 100 percent and never reports negative remaining counts", () => {
    const result = calculateHealthLibraryProgress({
      articles: Array.from({ length: 400 }, (_, index) => ({
        category: index < 200 ? "medical-conditions" : index < 300 ? "medical-tests" : "care-processes",
      })),
      symptoms: Array.from({ length: 150 }, () => ({})),
      equipment: Array.from({ length: 150 }, () => ({})),
    });
    expect(result.progressPercent).toBe(100);
    expect(result.collections.every((item) => item.remaining === 0)).toBe(true);
  });
});
