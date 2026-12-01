import { ARTICLES as ARTICLES_CORE } from "./library/articles";
import { ARTICLES_BATCH1 } from "./library/articles-batch1";
import { ARTICLES_BATCH2 } from "./library/articles-batch2";
import { ARTICLES_BATCH3 } from "./library/articles-batch3";
import { ARTICLES_BATCH4 } from "./library/articles-batch4";
import { ARTICLES_BATCH5 } from "./library/articles-batch5";
import { ARTICLES_BATCH6 } from "./library/articles-batch6";
import { ARTICLES_BATCH7 } from "./library/articles-batch7";
import { ARTICLES_BATCH8 } from "./library/articles-batch8";
import { ARTICLES_BATCH9 } from "./library/articles-batch9";
import { ARTICLES_BATCH10 } from "./library/articles-batch10";
import { ARTICLES_BATCH11 } from "./library/articles-batch11";
import { ARTICLES_BATCH12 } from "./library/articles-batch12";
import { SYMPTOM_GUIDES as SYMPTOM_GUIDES_CORE } from "./library/symptoms";
import { SYMPTOM_GUIDES_BATCH2 } from "./library/symptoms-batch2";
import { SYMPTOM_GUIDES_BATCH3 } from "./library/symptoms-batch3";
import { SYMPTOM_GUIDES_BATCH4 } from "./library/symptoms-batch4";
import { SYMPTOM_GUIDES_BATCH5 } from "./library/symptoms-batch5";
import { SYMPTOM_GUIDES_BATCH6 } from "./library/symptoms-batch6";
import { SYMPTOM_GUIDES_BATCH7 } from "./library/symptoms-batch7";
import { SYMPTOM_GUIDES_BATCH8 } from "./library/symptoms-batch8";
import { SYMPTOM_GUIDES_BATCH9 } from "./library/symptoms-batch9";
import { EQUIPMENT_GUIDES as EQUIPMENT_GUIDES_CORE } from "./library/equipment";
import { EQUIPMENT_GUIDES_BATCH2 } from "./library/equipment-batch2";
import { EQUIPMENT_GUIDES_BATCH3 } from "./library/equipment-batch3";
import { EQUIPMENT_GUIDES_BATCH4 } from "./library/equipment-batch4";
import { EQUIPMENT_GUIDES_BATCH5 } from "./library/equipment-batch5";
import { EQUIPMENT_GUIDES_BATCH6 } from "./library/equipment-batch6";
import { EQUIPMENT_GUIDES_BATCH7 } from "./library/equipment-batch7";
import { EQUIPMENT_GUIDES_BATCH8 } from "./library/equipment-batch8";
import { CHILDREN_GALLERY, FAMILY_GALLERY } from "./library/galleries";
import { FAQ_ITEMS } from "./faq";
import { AWARENESS_EVENTS } from "./awareness-calendar";
import {
  ARTICLE_CATEGORIES,
  type Article,
  type ArticleCategory,
  type ArticleCategorySlug,
  type ArticleSection,
  type AwarenessEvent,
  type ContentStatus,
  type EquipmentGuide,
  type FaqAudience,
  type FaqItem,
  type GalleryItem,
  type SymptomGuide,
} from "./types";

/**
 * Content registry — the single import surface for content APIs.
 * Publication filtering (status + admin overrides) happens server-side in
 * src/app/api/v1/content/_lib/ — never trust the client to filter.
 */

/** All library articles (core + editorial batches), single flat list. */
const ARTICLES = [
  ...ARTICLES_CORE,
  ...ARTICLES_BATCH1,
  ...ARTICLES_BATCH2,
  ...ARTICLES_BATCH3,
  ...ARTICLES_BATCH4,
  ...ARTICLES_BATCH5,
  ...ARTICLES_BATCH6,
  ...ARTICLES_BATCH7,
  ...ARTICLES_BATCH8,
  ...ARTICLES_BATCH9,
  ...ARTICLES_BATCH10,
  ...ARTICLES_BATCH11,
  ...ARTICLES_BATCH12,
];

/** All published-eligible symptom guides (batches merged, samples kept out of listing). */
const SYMPTOM_GUIDES = [...SYMPTOM_GUIDES_CORE, ...SYMPTOM_GUIDES_BATCH2, ...SYMPTOM_GUIDES_BATCH3, ...SYMPTOM_GUIDES_BATCH4, ...SYMPTOM_GUIDES_BATCH5, ...SYMPTOM_GUIDES_BATCH6, ...SYMPTOM_GUIDES_BATCH7, ...SYMPTOM_GUIDES_BATCH8, ...SYMPTOM_GUIDES_BATCH9];

/** All equipment guides (batches merged). */
const EQUIPMENT_GUIDES = [...EQUIPMENT_GUIDES_CORE, ...EQUIPMENT_GUIDES_BATCH2, ...EQUIPMENT_GUIDES_BATCH3, ...EQUIPMENT_GUIDES_BATCH4, ...EQUIPMENT_GUIDES_BATCH5, ...EQUIPMENT_GUIDES_BATCH6, ...EQUIPMENT_GUIDES_BATCH7, ...EQUIPMENT_GUIDES_BATCH8];

export * from "./types";
export {
  ARTICLES,
  SYMPTOM_GUIDES,
  EQUIPMENT_GUIDES,
  CHILDREN_GALLERY,
  FAMILY_GALLERY,
  FAQ_ITEMS,
  AWARENESS_EVENTS,
};
export {
  BD_EMERGENCY_NUMBERS,
  EMERGENCY_GUIDANCE,
  type EmergencyNumber,
  type EmergencyGuidance,
} from "./emergency";

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function symptomBySlug(slug: string): SymptomGuide | undefined {
  return SYMPTOM_GUIDES.find((s) => s.slug === slug);
}

export function equipmentBySlug(slug: string): EquipmentGuide | undefined {
  return EQUIPMENT_GUIDES.find((e) => e.slug === slug);
}

export function articlesByCategory(slug: ArticleCategorySlug): Article[] {
  return ARTICLES.filter((a) => a.category === slug);
}

export function articleCategory(slug: ArticleCategorySlug): ArticleCategory {
  return ARTICLE_CATEGORIES.find((c) => c.slug === slug)!;
}

export function faqByAudience(audience: FaqAudience): FaqItem[] {
  return FAQ_ITEMS.filter((f) => f.audience === audience);
}

/** Related articles that actually exist and are published. */
export function relatedArticles(article: Article, published: Set<string>): Article[] {
  return article.relatedSlugs
    .map((slug) => articleBySlug(slug))
    .filter((a): a is Article => !!a && published.has(a.slug));
}

/** Rendered key for admin publication overrides: e.g. "article:hand-hygiene-basics". */
export function contentKey(collection: "article" | "symptom" | "equipment", slug: string): string {
  return `${collection}:${slug}`;
}

/** Children's-health gallery (age groups + care moments). */
export function childrenGallery(category?: string): GalleryItem[] {
  return category
    ? CHILDREN_GALLERY.filter((g) => g.category === category)
    : CHILDREN_GALLERY;
}

/** Family / community / accessible-care gallery. */
export function familyGallery(category?: string): GalleryItem[] {
  return category
    ? FAMILY_GALLERY.filter((g) => g.category === category)
    : FAMILY_GALLERY;
}

/** The standing medical disclaimer shown on every educational page. */
export const MEDICAL_DISCLAIMER =
  "This content is for general health education only. It is not medical advice, does not diagnose any condition, and does not replace assessment or treatment by a qualified healthcare professional. If you feel unwell, consult a doctor. In an emergency call 999 (Bangladesh) or your local emergency number.";

/** Months indexed 1-12 for the awareness calendar UI. */
export const MONTH_NAMES = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function upcomingEvents(fromMonth: number, count: number): AwarenessEvent[] {
  const sorted = [...AWARENESS_EVENTS].sort((a, b) => a.month - b.month || (a.day ?? 0) - (b.day ?? 0));
  const rotate = sorted.filter((e) => e.month >= fromMonth);
  const rest = sorted.filter((e) => e.month < fromMonth);
  return [...rotate, ...rest].slice(0, count);
}

export type { ContentStatus, ArticleSection };
