import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../src/content";

type Auditable = {
  slug: string;
  summary: string;
  sources: { title: string; publisher: string; url: string }[];
  status: string;
  medicalReviewer: { name: string; credentials: string } | null;
  image?: string | null;
};

const collections: [string, Auditable[]][] = [
  ["articles", ARTICLES],
  ["symptoms", SYMPTOM_GUIDES],
  ["equipment", EQUIPMENT_GUIDES],
];

let errors = 0;
let warnings = 0;
const total = collections.reduce((sum, [, entries]) => sum + entries.length, 0);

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

    if (!entry.summary.trim()) {
      console.error(`ERROR [${collection}/${entry.slug}]: missing summary`);
      errors++;
    }

    if (entry.status === "PUBLISHED") {
      published++;
      if (!entry.medicalReviewer) {
        console.warn(`WARNING [${collection}/${entry.slug}]: published without a recorded medical reviewer`);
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
        if (url.protocol !== "https:") {
          console.warn(`WARNING [${collection}/${entry.slug}]: non-HTTPS source URL`);
          warnings++;
        }
      } catch {
        console.error(`ERROR [${collection}/${entry.slug}]: invalid source URL`);
        errors++;
      }
    }

    if (!entry.image) {
      warnings++;
    }
  }

  console.log(`${collection}: ${entries.length} records | ${published} module-published | ${drafts} not published`);
}

console.log(`\nHealth Library audit: ${total} total records | ${errors} errors | ${warnings} warnings`);
console.log("Note: module status is not the same as the live public count; admin publication overrides may change public visibility.");
if (errors > 0) process.exitCode = 1;
