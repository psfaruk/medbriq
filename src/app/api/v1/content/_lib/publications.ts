import { getStore } from "@/lib/data";
import { canServeImageAsset, isPubliclyServed as applyPublicationPolicy } from "./publication-policy";
import { cached, invalidateMemoryCache } from "@/lib/cache";
import {
  ARTICLES,
  EQUIPMENT_GUIDES,
  SYMPTOM_GUIDES,
  contentKey,
  CONTENT_STATUSES,
  type Article,
  type ContentStatus,
  type EquipmentGuide,
  type SymptomGuide,
} from "@/content";

/**
 * Content publication resolution (spec §13).
 *
 * Only items with source status PUBLISHED can be served publicly. Overrides
 * may hide or restore an eligible item, but can never promote a draft or
 * bypass an earlier editorial / medical review stage.
 *
 * Publication overrides and editorial workflow state use the active DataStore
 * so local Prisma, Firestore and Hybrid deployments share the same semantics.
 */

const OVERRIDE_PREFIX = "content:pub:";

type Overrides = Map<string, boolean>;

async function loadOverrides(): Promise<Overrides> {
  try {
    const rows = await getStore().listPlatformSettings(OVERRIDE_PREFIX);
    const map = new Map<string, boolean>();
    for (const row of rows) {
      map.set(row.key.slice(OVERRIDE_PREFIX.length), row.value === "true");
    }
    return map;
  } catch {
    // DB unavailable (e.g. exotic store config) — fall back to module truth.
    return new Map();
  }
}

function overridesCached(): Promise<Overrides> {
  return cached("content:overrides", 30_000, loadOverrides);
}

export async function setPublicationOverride(
  collection: "article" | "symptom" | "equipment",
  slug: string,
  published: boolean,
  updatedBy: string | null = null
): Promise<void> {
  const key = `${OVERRIDE_PREFIX}${contentKey(collection, slug)}`;
  if (!hasContentItem(collection, slug)) throw new Error("Content item not found.");
  if (published && !canEnablePublication(collection, slug)) {
    throw new Error("Content must reach the PUBLISHED workflow stage before it can be served publicly.");
  }
  await getStore().setPlatformSetting(key, String(published), updatedBy);
  invalidateMemoryCache("content:");
}

export function getSourceContentStatus(
  collection: "article" | "symptom" | "equipment",
  slug: string
): ContentStatus | null {
  if (collection === "article") return ARTICLES.find((item) => item.slug === slug)?.status ?? null;
  if (collection === "symptom") return SYMPTOM_GUIDES.find((item) => item.slug === slug)?.status ?? null;
  return EQUIPMENT_GUIDES.find((item) => item.slug === slug)?.status ?? null;
}

export function canEnablePublication(
  collection: "article" | "symptom" | "equipment",
  slug: string
): boolean {
  return getSourceContentStatus(collection, slug) === "PUBLISHED";
}

export function hasContentItem(
  collection: "article" | "symptom" | "equipment",
  slug: string
): boolean {
  return getSourceContentStatus(collection, slug) !== null;
}

function isPubliclyServed(
  status: ContentStatus,
  slug: string,
  collection: "article" | "symptom" | "equipment",
  overrides: Overrides
): boolean {
  return applyPublicationPolicy(status, overrides.get(contentKey(collection, slug)));
}

/** Public, non-diagnostic summary shapes (no workflow internals). */
export type ArticleSummaryDto = {
  slug: string;
  title: string;
  titleBn: string | null;
  summary: string;
  category: string;
  image: string | null;
  imageAlt: string | null;
  imageSourceUrl: string | null;
  imageLicense: string | null;
  imageAttribution: string | null;
  aliases: string[];
  aliasesBn: string[];
  bodySystems: string[];
  specialties: string[];
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  emergencyNote: boolean;
};

export type SymptomSummaryDto = {
  slug: string;
  title: string;
  titleBn: string | null;
  summary: string;
  category: string | null;
  aliases: string[];
  aliasesBn: string[];
  bodySystems: string[];
  specialties: string[];
  image: string | null;
  imageAlt: string | null;
  imageSourceUrl: string | null;
  imageLicense: string | null;
  imageAttribution: string | null;
};

export type EquipmentSummaryDto = {
  slug: string;
  name: string;
  nameBn: string | null;
  summary: string;
  icon: string;
  category: string | null;
  aliases: string[];
  aliasesBn: string[];
  bodySystems: string[];
  specialties: string[];
  image: string | null;
  imageAlt: string | null;
  imageSourceUrl: string | null;
  imageLicense: string | null;
  imageAttribution: string | null;
};

function readMinutes(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export async function publicArticles(): Promise<ArticleSummaryDto[]> {
  const overrides = await overridesCached();
  return ARTICLES.filter((a) =>
    isPubliclyServed(a.status, a.slug, "article", overrides)
  ).map((a) => ({
    slug: a.slug,
    title: a.title,
    titleBn: a.titleBn,
    summary: a.summary,
    category: a.category,
    image: canServeImageAsset(a) ? a.image ?? null : null,
    imageAlt: canServeImageAsset(a) ? a.imageAlt ?? null : null,
    imageSourceUrl: canServeImageAsset(a) ? a.imageSourceUrl ?? null : null,
    imageLicense: canServeImageAsset(a) ? a.imageLicense ?? null : null,
    imageAttribution: canServeImageAsset(a) ? a.imageAttribution ?? null : null,
    aliases: a.aliases ?? [],
    aliasesBn: a.aliasesBn ?? [],
    bodySystems: a.bodySystems ?? [],
    specialties: a.specialties ?? [],
    publishedAt: a.publishedAt,
    updatedAt: a.updatedAt,
    readMinutes: readMinutes(
      a.sections.map((s) => s.body).join(" ") + a.summary
    ),
    emergencyNote: !!a.emergencyNote,
  }));
}

export async function publicArticle(slug: string): Promise<Article | null> {
  const overrides = await overridesCached();
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return null;
  if (!isPubliclyServed(article.status, article.slug, "article", overrides)) {
    return null;
  }
  return { ...article, image: canServeImageAsset(article) ? article.image ?? null : null };
}

export async function publicSymptomSummaries(): Promise<SymptomSummaryDto[]> {
  const overrides = await overridesCached();
  return SYMPTOM_GUIDES.filter((s) =>
    isPubliclyServed(s.status, s.slug, "symptom", overrides)
  ).map((s) => ({
    slug: s.slug,
    title: s.title,
    titleBn: s.titleBn,
    summary: s.summary,
    category: s.category ?? null,
    aliases: s.aliases ?? [],
    aliasesBn: s.aliasesBn ?? [],
    bodySystems: s.bodySystems ?? [],
    specialties: s.relevantSpecialties ?? [],
    image: canServeImageAsset(s) ? s.image ?? null : null,
    imageAlt: canServeImageAsset(s) ? s.imageAlt ?? null : null,
    imageSourceUrl: canServeImageAsset(s) ? s.imageSourceUrl ?? null : null,
    imageLicense: canServeImageAsset(s) ? s.imageLicense ?? null : null,
    imageAttribution: canServeImageAsset(s) ? s.imageAttribution ?? null : null,
  }));
}

export async function publicSymptom(slug: string): Promise<SymptomGuide | null> {
  const overrides = await overridesCached();
  const guide = SYMPTOM_GUIDES.find((s) => s.slug === slug);
  if (!guide) return null;
  if (!isPubliclyServed(guide.status, guide.slug, "symptom", overrides)) {
    return null;
  }
  return { ...guide, image: canServeImageAsset(guide) ? guide.image ?? null : null };
}

export async function publicEquipmentSummaries(): Promise<EquipmentSummaryDto[]> {
  const overrides = await overridesCached();
  return EQUIPMENT_GUIDES.filter((e) =>
    isPubliclyServed(e.status, e.slug, "equipment", overrides)
  ).map((e) => ({
    slug: e.slug,
    name: e.name,
    nameBn: e.nameBn,
    summary: e.summary,
    icon: e.icon,
    category: e.category ?? null,
    aliases: e.aliases ?? [],
    aliasesBn: e.aliasesBn ?? [],
    bodySystems: e.bodySystems ?? [],
    specialties: e.relatedSpecialties ?? [],
    image: canServeImageAsset(e) ? e.image ?? null : null,
    imageAlt: canServeImageAsset(e) ? e.imageAlt ?? null : null,
    imageSourceUrl: canServeImageAsset(e) ? e.imageSourceUrl ?? null : null,
    imageLicense: canServeImageAsset(e) ? e.imageLicense ?? null : null,
    imageAttribution: canServeImageAsset(e) ? e.imageAttribution ?? null : null,
  }));
}

export async function publicEquipment(slug: string): Promise<EquipmentGuide | null> {
  const overrides = await overridesCached();
  const guide = EQUIPMENT_GUIDES.find((e) => e.slug === slug);
  if (!guide) return null;
  if (!isPubliclyServed(guide.status, guide.slug, "equipment", overrides)) {
    return null;
  }
  return { ...guide, image: canServeImageAsset(guide) ? guide.image ?? null : null };
}

/** Related published articles for an article (admin-invisible filtering). */
export async function publishedSlugsFor(article: Article): Promise<Set<string>> {
  const overrides = await overridesCached();
  const set = new Set<string>();
  for (const a of ARTICLES) {
    if (isPubliclyServed(a.status, a.slug, "article", overrides)) {
      set.add(a.slug);
    }
  }
  return set;
}


const WORKFLOW_PREFIX = "content:workflow:";

export type ContentWorkflowActor = { id: string; name: string; role: string };
export type ContentWorkflowState = {
  status: ContentStatus;
  editorReviewer?: ContentWorkflowActor;
  medicalReviewer?: ContentWorkflowActor & { registrationNumber: string; reviewedAt: string; decision: "approve" | "request_changes" };
  history: Array<{ from: ContentStatus; to: ContentStatus; action: string; actorId: string; actorName: string; at: string; note?: string }>;
  updatedAt: string;
};

function parseWorkflowState(raw: string | null): ContentWorkflowState | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as ContentWorkflowState;
    if (!value || !Array.isArray(value.history) || !CONTENT_STATUSES.includes(value.status)) return null;
    return value;
  } catch {
    return null;
  }
}

export async function getContentWorkflowState(
  collection: "article" | "symptom" | "equipment",
  slug: string
): Promise<ContentWorkflowState | null> {
  return parseWorkflowState(await getStore().getPlatformSetting(`${WORKFLOW_PREFIX}${contentKey(collection, slug)}`));
}

async function loadWorkflowStates(): Promise<Map<string, ContentWorkflowState>> {
  const rows = await getStore().listPlatformSettings(WORKFLOW_PREFIX);
  const states = new Map<string, ContentWorkflowState>();
  for (const row of rows) {
    const key = row.key.slice(WORKFLOW_PREFIX.length);
    const state = parseWorkflowState(row.value);
    if (state) states.set(key, state);
  }
  return states;
}

export async function setContentWorkflowState(
  collection: "article" | "symptom" | "equipment",
  slug: string,
  state: ContentWorkflowState,
  updatedBy: string
): Promise<void> {
  await getStore().setPlatformSetting(
    `${WORKFLOW_PREFIX}${contentKey(collection, slug)}`,
    JSON.stringify(state),
    updatedBy
  );
  invalidateMemoryCache("content:workflow:");
}

// ── Admin-facing (includes workflow internals) ─────────────────────

export type AdminContentItem = {
  collection: "article" | "symptom" | "equipment";
  key: string; // "article:slug"
  title: string;
  category: string;
  status: ContentStatus;
  modulePublished: boolean;
  override: boolean | null;
  served: boolean;
  medicalReviewer: string | null;
  editorReviewer: string | null;
  reviewedAt: string | null;
  publishedAt: string;
  updatedAt: string;
};

export async function adminContentList(): Promise<AdminContentItem[]> {
  const [overrides, workflowStates] = await Promise.all([overridesCached(), loadWorkflowStates()]);
  const items: AdminContentItem[] = [];
  for (const a of ARTICLES) {
    const override = overrides.get(contentKey("article", a.slug)) ?? null;
    const workflow = workflowStates.get(contentKey("article", a.slug));
    items.push({
      collection: "article",
      key: contentKey("article", a.slug),
      title: a.title,
      category: a.category,
      status: workflow?.status ?? a.status,
      modulePublished: a.status === "PUBLISHED",
      override,
      served: isPubliclyServed(a.status, a.slug, "article", overrides),
      medicalReviewer: workflow?.medicalReviewer?.name ?? a.medicalReviewer?.name ?? null,
      editorReviewer: workflow?.editorReviewer?.name ?? null,
      reviewedAt: workflow?.medicalReviewer?.reviewedAt ?? a.reviewedAt,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
    });
  }
  for (const s of SYMPTOM_GUIDES) {
    const override = overrides.get(contentKey("symptom", s.slug)) ?? null;
    const workflow = workflowStates.get(contentKey("symptom", s.slug));
    items.push({
      collection: "symptom",
      key: contentKey("symptom", s.slug),
      title: s.title,
      category: "Symptom guide",
      status: workflow?.status ?? s.status,
      modulePublished: s.status === "PUBLISHED",
      override,
      served: isPubliclyServed(s.status, s.slug, "symptom", overrides),
      medicalReviewer: workflow?.medicalReviewer?.name ?? s.medicalReviewer?.name ?? null,
      editorReviewer: workflow?.editorReviewer?.name ?? null,
      reviewedAt: workflow?.medicalReviewer?.reviewedAt ?? s.reviewedAt,
      publishedAt: s.publishedAt,
      updatedAt: s.updatedAt,
    });
  }
  for (const e of EQUIPMENT_GUIDES) {
    const override = overrides.get(contentKey("equipment", e.slug)) ?? null;
    const workflow = workflowStates.get(contentKey("equipment", e.slug));
    items.push({
      collection: "equipment",
      key: contentKey("equipment", e.slug),
      title: e.name,
      category: "Equipment guide",
      status: workflow?.status ?? e.status,
      modulePublished: e.status === "PUBLISHED",
      override,
      served: isPubliclyServed(e.status, e.slug, "equipment", overrides),
      medicalReviewer: workflow?.medicalReviewer?.name ?? e.medicalReviewer?.name ?? null,
      editorReviewer: workflow?.editorReviewer?.name ?? null,
      reviewedAt: workflow?.medicalReviewer?.reviewedAt ?? e.reviewedAt,
      publishedAt: e.publishedAt,
      updatedAt: e.updatedAt,
    });
  }
  return items;
}
