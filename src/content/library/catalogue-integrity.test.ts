import { describe, expect, test } from "bun:test";
import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../index";

describe("Health Library catalogue integrity", () => {
  test("each collection has unique, non-empty slugs", () => {
    const collections = [
      ["articles", ARTICLES],
      ["symptoms", SYMPTOM_GUIDES],
      ["equipment", EQUIPMENT_GUIDES],
    ] as const;

    for (const [name, entries] of collections) {
      const slugs = entries.map((entry) => entry.slug);
      expect(slugs.every((slug) => slug.trim().length > 0), name).toBe(true);
      expect(new Set(slugs).size, name).toBe(slugs.length);
    }
  });

  test("every article related slug resolves to an article", () => {
    const articleSlugs = new Set(ARTICLES.map((article) => article.slug));

    for (const article of ARTICLES) {
      expect(article.relatedSlugs.includes(article.slug), article.slug).toBe(false);
      for (const relatedSlug of article.relatedSlugs) {
        expect(articleSlugs.has(relatedSlug), `${article.slug} -> ${relatedSlug}`).toBe(true);
      }
    }
  });
});
