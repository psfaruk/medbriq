import { describe, expect, test } from "bun:test";
import { normalizeRelatedSlugs, selectRelatedItems } from "./related";

describe("related article lookup", () => {
  test("normalizes, deduplicates and bounds requested slugs", () => {
    expect(normalizeRelatedSlugs("one, two,one, ../bad,UPPER,three")).toEqual([
      "one", "two", "three",
    ]);
    expect(normalizeRelatedSlugs(null)).toEqual([]);
    expect(normalizeRelatedSlugs("x".repeat(1201))).toEqual([]);
  });

  test("returns only published records in the requested order", () => {
    const published = [
      { slug: "second", title: "Second" },
      { slug: "first", title: "First" },
    ];
    expect(selectRelatedItems(["first", "missing", "second"], published)).toEqual([
      { slug: "first", title: "First" },
      { slug: "second", title: "Second" },
    ]);
  });

  test("caps the lookup at six unique slugs", () => {
    expect(normalizeRelatedSlugs("a,b,c,d,e,f,g,h")).toHaveLength(6);
  });
});
