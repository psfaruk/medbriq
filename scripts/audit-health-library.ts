import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../src/content";
import { canServeImageAsset } from "../src/app/api/v1/content/_lib/publication-policy";

type Auditable = {
  slug: string;
  summary: string;
  sources: { title: string; publisher: string; url: string }[];
  status: string;
  reviewedAt: string | null;
  medicalReviewer: { name: string; credentials: string } | null;
  image?: string | null;
  imageAlt?: string | null;
  imageSourceUrl?: string | null;
  imageLicense?: string | null;
  imageAttribution?: string | null;
  imageOrigin?: "PROJECT_ORIGINAL_AI" | "THIRD_PARTY" | null;
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  imageReviewedBy?: string | null;
  imageReviewerCredentials?: string | null;
  imageReviewerRegistrationNumber?: string | null;
  imageReviewedAt?: string | null;
  relatedSlugs?: string[];
};

const collections: [string, Auditable[]][] = [
  ["articles", ARTICLES],
  ["symptoms", SYMPTOM_GUIDES],
  ["equipment", EQUIPMENT_GUIDES],
];

let errors = 0;
let warnings = 0;
const total = collections.reduce((sum, [, entries]) => sum + entries.length, 0);
const articleSlugs = new Set(ARTICLES.map((article) => article.slug));

for (const [collection, entries] of collections) {
  const seen = new Set<string>();
  let published = 0;
  let drafts = 0;

  for (const entry of entries) {
    if (!entry.slug.trim()) {
      console.error(`ERROR [${collection}]: empty slug`);
      errors++;
    } else if (seen.has(entry.slug)) {
      console.error(`ERROR [${collection}]: duplicate slug "${entry.slug}"`);
      errors++;
    }
    seen.add(entry.slug);

    if (collection === "articles") {
      for (const relatedSlug of entry.relatedSlugs ?? []) {
        if (!articleSlugs.has(relatedSlug)) {
          console.error(`ERROR [articles/${entry.slug}]: unresolved related article "${relatedSlug}"`);
          errors++;
        }
        if (relatedSlug === entry.slug) {
          console.error(`ERROR [articles/${entry.slug}]: article cannot link to itself`);
          errors++;
        }
      }
    }

    if (!entry.summary.trim()) {
      console.error(`ERROR [${collection}/${entry.slug}]: missing summary`);
      errors++;
    }

    for (const field of ["publishedAt", "updatedAt"] as const) {
      if (!Number.isFinite(Date.parse(entry[field]))) {
        console.error(`ERROR [${collection}/${entry.slug}]: invalid ${field} date`);
        errors++;
      }
    }

    if (entry.status === "PUBLISHED") {
      published++;
      if (!entry.medicalReviewer || !entry.medicalReviewer.name.trim() || !entry.medicalReviewer.credentials.trim()) {
        console.warn(`WARNING [${collection}/${entry.slug}]: published without complete qualified reviewer details`);
        warnings++;
      }
      if (!entry.reviewedAt || !Number.isFinite(Date.parse(entry.reviewedAt))) {
        console.warn(`WARNING [${collection}/${entry.slug}]: published without a valid review date`);
        warnings++;
      }
    } else {
      drafts++;
    }

    if (entry.sources.length === 0) {
      console.warn(`WARNING [${collection}/${entry.slug}]: no source references`);
      warnings++;
    }

    for (const source of entry.sources) {
      try {
        const url = new URL(source.url);
        if (url.protocol !== "https:" || !url.hostname) {
          console.warn(`WARNING [${collection}/${entry.slug}]: source URL is not a secure HTTPS URL`);
          warnings++;
        }
        if (!source.title.trim() || !source.publisher.trim()) {
          console.warn(`WARNING [${collection}/${entry.slug}]: source is missing a title or publisher`);
          warnings++;
        }
      } catch {
        console.error(`ERROR [${collection}/${entry.slug}]: invalid source URL`);
        errors++;
      }
    }

    if (!entry.image?.trim()) {
      console.warn(`WARNING [${collection}/${entry.slug}]: missing licensed image or clearly labelled illustration`);
      warnings++;
    } else {
      const sourceIsHttps = (() => {
        try {
          const source = new URL(entry.imageSourceUrl ?? "");
          return source.protocol === "https:" && Boolean(source.hostname);
        } catch {
          return false;
        }
      })();
      const imageReviewComplete = entry.imageReviewStatus === "APPROVED"
        && Boolean(entry.imageReviewedBy?.trim())
        && Boolean(entry.imageReviewerCredentials?.trim())
        && Boolean(entry.imageReviewerRegistrationNumber?.trim())
        && Boolean(entry.imageReviewedAt && Number.isFinite(Date.parse(entry.imageReviewedAt)));
      const provenanceComplete = Boolean(entry.imageAlt?.trim())
        && sourceIsHttps
        && Boolean(entry.imageLicense?.trim())
        && Boolean(entry.imageAttribution?.trim());
      // Project-original AI artwork is served under its documented provenance
      // (see docs/HEALTH-LIBRARY-IMAGE-CURATION.md); third-party assets keep
      // the full independent review gate.
      const imageServed = canServeImageAsset(entry);
      if (!imageServed || !provenanceComplete) {
        console.warn(
          entry.imageOrigin === "PROJECT_ORIGINAL_AI"
            ? `WARNING [${collection}/${entry.slug}]: image record incomplete or asset file still pending`
            : `WARNING [${collection}/${entry.slug}]: image is withheld from public APIs until provenance, alt text, and independent image review are complete`
        );
        warnings++;
      }
    }
  }

  console.log(`${collection}: ${entries.length} records | ${published} module-published | ${drafts} not published`);
}

console.log(`\nHealth Library audit: ${total} total records | ${Math.min(100, Math.round((total / 500) * 100))}% of the 500-record target | ${errors} errors | ${warnings} warnings`);
console.log("Note: module status is not the same as the live public count; admin publication overrides may change public visibility.");
if (errors > 0) process.exitCode = 1;
