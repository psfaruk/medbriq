import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../src/content";
import { buildImageBacklogEntry, summarizeImageBacklog, summarizeImageBacklogByCollection } from "./lib/health-library-image-backlog";

const publicRoot = resolve(process.cwd(), "public");
const outputPath = resolve(process.cwd(), "docs/health-library-image-backlog.json");

const records = [
  ...ARTICLES.map((entry) => buildImageBacklogEntry("articles", entry, publicRoot)),
  ...SYMPTOM_GUIDES.map((entry) => buildImageBacklogEntry("symptoms", entry, publicRoot)),
  ...EQUIPMENT_GUIDES.map((entry) => buildImageBacklogEntry("equipment", entry, publicRoot)),
];

const report = {
  generatedAt: new Date().toISOString(),
  policy: "Missing provenance or alt text is reported, never fabricated. Existing asset presence does not imply clinical review or license verification.",
  summary: summarizeImageBacklog(records),
  summaryByCollection: summarizeImageBacklogByCollection(records),
  records,
};

mkdirSync(resolve(process.cwd(), "docs"), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(report, null, 2)}\\n`, "utf8");
console.log(`Wrote ${records.length} Health Library image records to docs/health-library-image-backlog.json`);
console.log(JSON.stringify(report.summary, null, 2));
if (report.summary.invalidPaths > 0 || report.summary.missingFiles > 0) {
  console.error("Image backlog generation found invalid or broken local asset references.");
  process.exitCode = 1;
}
