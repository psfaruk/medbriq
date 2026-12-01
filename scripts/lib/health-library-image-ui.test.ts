import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, test } from "bun:test";

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("Health Library image gallery UI contracts", () => {
  test("shared image component provides loading, error fallback, alt text and responsive sizes", () => {
    const source = read("src/components/portal/education/health-library-image.tsx");
    expect(source).toContain("onLoad={() => setLoaded(true)}");
    expect(source).toContain("onError={() => setFailed(true)}");
    expect(source).toContain("animate-pulse");
    expect(source).toContain("alt={alt}");
    expect(source).toContain("sizes={sizes}");
    expect(source).toContain("if (failed)");
  });

  test("symptom and equipment cards keep mobile-first responsive grid breakpoints", () => {
    const symptoms = read("src/components/portal/education/symptom-views.tsx");
    const equipment = read("src/components/portal/education/equipment-views.tsx");
    expect(symptoms).toContain("grid gap-4 sm:grid-cols-2 lg:grid-cols-3");
    expect(equipment).toContain("grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4");
    expect(symptoms).toContain("HealthLibraryImage");
    expect(equipment).toContain("HealthLibraryImage");
  });

  test("homepage symptom gallery supports touch-friendly horizontal scroll snapping", () => {
    const home = read("src/components/portal/home/sections.tsx");
    expect(home).toContain("snap-x snap-mandatory");
    expect(home).toContain("w-64 shrink-0 snap-start sm:w-72");
    expect(home).toContain("HealthLibraryImage");
  });

  test("article detail and article cards use the resilient image component", () => {
    const article = read("src/components/portal/library/article-view.tsx");
    const home = read("src/components/portal/home/sections.tsx");
    expect(article).toContain("HealthLibraryImage");
    expect(home).toContain("Illustration for");
  });
});

  test("symptom and equipment detail galleries expose alt text and provenance", () => {
    const symptoms = read("src/components/portal/education/symptom-views.tsx");
    const equipment = read("src/components/portal/education/equipment-views.tsx");
    for (const source of [symptoms, equipment]) {
      expect(source).toContain("alt={guide.imageAlt ??");
      expect(source).toContain("guide.imageAttribution");
      expect(source).toContain("guide.imageLicense");
      expect(source).toContain('rel="noopener noreferrer"');
      expect(source).toContain('Educational visual');
    }
  });

  test("article detail gallery displays alt text, source, license and attribution", () => {
    const article = read("src/components/portal/library/article-view.tsx");
    expect(article).toContain("alt={article.imageAlt ??");
    expect(article).toContain("article.imageAttribution");
    expect(article).toContain("article.imageLicense");
    expect(article).toContain("article.imageSourceUrl");
    expect(article).toContain('rel="noopener noreferrer"');
  });

  test("mobile image frames reserve space and use responsive image size hints", () => {
    const article = read("src/components/portal/library/article-view.tsx");
    const symptoms = read("src/components/portal/education/symptom-views.tsx");
    const equipment = read("src/components/portal/education/equipment-views.tsx");
    expect(article).toContain("aspect-[16/9]");
    expect(symptoms).toContain("aspect-[4/3]");
    expect(equipment).toContain("aspect-[4/3]");
    for (const source of [article, symptoms, equipment]) {
      expect(source).toContain("sizes=");
    }
  });
