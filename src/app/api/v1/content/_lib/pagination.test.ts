import { describe, expect, test } from "bun:test";
import { articlePageWindow } from "./pagination";

describe("articlePageWindow", () => {
  test("uses safe defaults for missing and malformed parameters", () => {
    expect(articlePageWindow(null, null, 50)).toEqual({
      start: 0,
      end: 24,
      pagination: {
        page: 1, limit: 24, total: 50, totalPages: 3,
        hasNextPage: true, hasPreviousPage: false,
      },
    });
    expect(articlePageWindow("2.5", "-1", 50).pagination.page).toBe(1);
  });

  test("caps page size at 60", () => {
    expect(articlePageWindow("1", "500", 100).pagination.limit).toBe(60);
  });

  test("normalizes requests beyond the last page", () => {
    const result = articlePageWindow("999", "18", 20);
    expect(result.start).toBe(18);
    expect(result.end).toBe(36);
    expect(result.pagination.page).toBe(2);
    expect(result.pagination.hasNextPage).toBe(false);
    expect(result.pagination.hasPreviousPage).toBe(true);
  });

  test("returns a stable empty first page for an empty catalogue", () => {
    const result = articlePageWindow("8", "18", 0);
    expect(result.start).toBe(0);
    expect(result.pagination.totalPages).toBe(1);
    expect(result.pagination.page).toBe(1);
    expect(result.pagination.hasPreviousPage).toBe(false);
  });
});
