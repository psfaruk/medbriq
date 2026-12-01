import { existsSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../src/content";

type ImageEntry = {
  slug: string;
  title?: string;
  name?: string;
  image?: string | null;
};

const collections: [string, ImageEntry[]][] = [
  ["articles", ARTICLES],
  ["symptoms", SYMPTOM_GUIDES],
  ["equipment", EQUIPMENT_GUIDES],
];

type ImageState = "present" | "missing_metadata" | "invalid_path" | "missing_file";

function inspectImage(image: string | null | undefined): ImageState {
  if (!image?.trim()) return "missing_metadata";
  if (!image.startsWith("/images/library/") || image.includes("\\") || image.includes("?") || image.includes("#")) {
    return "invalid_path";
  }

  const publicRoot = resolve(process.cwd(), "public");
  const assetPath = resolve(publicRoot, image.slice(1));
  const fromPublic = relative(publicRoot, assetPath);
  if (!fromPublic || fromPublic === ".." || fromPublic.startsWith(`..${sep}`) || fromPublic.startsWith(sep)) {
    return "invalid_path";
  }

  return existsSync(assetPath) ? "present" : "missing_file";
}

const totals: Record<ImageState, number> = {
  present: 0,
  missing_metadata: 0,
  invalid_path: 0,
  missing_file: 0,
};

const missing: { collection: string; slug: string; label: string; state: ImageState; expectedPath: string }[] = [];

for (const [collection, entries] of collections) {
  for (const entry of entries) {
    const state = inspectImage(entry.image);
    totals[state]++;
    if (state !== "present") {
      missing.push({
        collection,
        slug: entry.slug,
        label: entry.title ?? entry.name ?? entry.slug,
        state,
        expectedPath: `/images/library/${collection}/${entry.slug}.png`,
      });
    }
  }
}

console.log("Health Library image asset audit");
console.log(`Total records: ${Object.values(totals).reduce((sum, count) => sum + count, 0)}`);
console.log(`Present: ${totals.present}`);
console.log(`Missing image metadata: ${totals.missing_metadata}`);
console.log(`Invalid image paths: ${totals.invalid_path}`);
console.log(`Referenced files not found: ${totals.missing_file}`);

if (missing.length > 0) {
  console.log("");
  console.log("Image work queue (no placeholder assets are generated):");
  for (const item of missing) {
    console.log(`[${item.state}] ${item.collection}/${item.slug} — ${item.label} — expected: ${item.expectedPath}`);
  }
}

if (totals.invalid_path > 0 || totals.missing_file > 0) {
  console.error("Image audit failed: fix invalid or broken local asset references.");
  process.exitCode = 1;
}
