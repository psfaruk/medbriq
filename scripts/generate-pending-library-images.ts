import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { join } from "node:path";

/**
 * Finish the pending Health Library artwork listed in
 * docs/health-library-image-pending.json.
 *
 * Steps:
 *   1. For every pending entry without a local file, generate the artwork by
 *      calling the `z-ai image` CLI (Z.ai CLI; install separately). Prompts,
 *      alt text, licence and attribution are already recorded per entry.
 *   2. Once a file exists, insert the provenance metadata block into the
 *      matching content record (articles/symptoms/equipment modules).
 *
 * Run from the repo root:  bun scripts/generate-pending-library-images.ts
 * Then verify with:       bun run audit:health-library:images
 *                        bun run test:health-library
 */

const REPO = process.cwd();
const PUBLIC_ROOT = join(REPO, "public");
const LIB = join(REPO, "src", "content", "library");
const PENDING_PATH = join(REPO, "docs", "health-library-image-pending.json");

type PendingEntry = {
  collection: "articles" | "symptoms" | "equipment";
  slug: string;
  file: string;
  alt: string;
  prompt: string;
  imageSourceUrl: string;
  imageLicense: string;
  imageAttribution: string;
  imageOrigin: "PROJECT_ORIGINAL_AI";
  imageReviewStatus: "PENDING";
};

const pending: PendingEntry[] = JSON.parse(readFileSync(PENDING_PATH, "utf8"));
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function valid(path: string): boolean {
  try {
    return existsSync(path) && readFileSync(path).length > 8000;
  } catch {
    return false;
  }
}

function generate(entry: PendingEntry): Promise<boolean> {
  const out = join(PUBLIC_ROOT, entry.file.slice(1));
  return new Promise((resolve) => {
    const child = spawn("z-ai", ["image", "-p", entry.prompt, "-o", out, "-s", "1152x864"], {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let err = "";
    child.stderr?.on("data", (d: Buffer) => (err += d.toString()));
    child.on("error", () => resolve(false));
    child.on("close", () => {
      if (valid(out)) return resolve(true);
      console.log(`  generation failed for ${entry.slug}: ${err.split("\n")[0] ?? ""}`.slice(0, 140));
      resolve(false);
    });
  });
}

// 1) generate missing artwork
const missing = pending.filter((p) => !valid(join(PUBLIC_ROOT, p.file.slice(1))));
console.log(`pending artwork: ${pending.length}, files still missing: ${missing.length}`);
let generated = 0;
for (const entry of missing) {
  const backoffs = [0, 10000, 25000, 60000];
  for (const wait of backoffs) {
    if (wait) await sleep(wait);
    if (await generate(entry)) {
      generated++;
      console.log(`  generated ${entry.file}`);
      break;
    }
  }
}
console.log(`generated ${generated} of ${missing.length} missing files`);

// 2) apply metadata to records whose file now exists
const files = readdirSync(LIB).filter(
  (f) =>
    (f.startsWith("articles") || f.startsWith("symptoms") || f.startsWith("equipment")) &&
    f.endsWith(".ts") &&
    !f.endsWith(".test.ts")
);

const bySlug = new Map(pending.map((p) => [p.slug, p]));
let updated = 0;
for (const file of files) {
  const path = join(LIB, file);
  const lines = readFileSync(path, "utf8").split("\n");
  let changed = false;
  const out: string[] = [];

  for (const line of lines) {
    out.push(line);
    const slugMatch = line.match(/^(\s*)slug: "([^"]+)",?$/);
    if (!slugMatch) continue;
    const entry = bySlug.get(slugMatch[2]);
    if (!entry) continue;
    if (!valid(join(PUBLIC_ROOT, entry.file.slice(1)))) continue; // still no file
    const indent = slugMatch[1];
    const block = [
      `${indent}image: "${entry.file}",`,
      `${indent}imageAlt: ${JSON.stringify(entry.alt)},`,
      `${indent}imageSourceUrl: "${entry.imageSourceUrl}",`,
      `${indent}imageLicense: "${entry.imageLicense}",`,
      `${indent}imageAttribution: ${JSON.stringify(entry.imageAttribution)},`,
      `${indent}imageOrigin: "PROJECT_ORIGINAL_AI",`,
      `${indent}imageReviewStatus: "PENDING",`,
    ];
    out.push(...block);
    changed = true;
    updated++;
    console.log(`  metadata applied: ${entry.slug}`);
  }

  if (changed) writeFileSync(path, out.join("\n"));
}

console.log(`\ndone. generated=${generated}, records updated=${updated}`);
console.log("next: bun run audit:health-library:images && bun run test:health-library");
