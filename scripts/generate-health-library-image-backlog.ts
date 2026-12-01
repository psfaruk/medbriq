import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ARTICLES, SYMPTOM_GUIDES, EQUIPMENT_GUIDES } from "../src/content";
import { buildImageBacklogEntry, imageBacklogToCsv, summarizeImageBacklog, summarizeImageBacklogByCollection } from "./lib/health-library-image-backlog";

const publicRoot = resolve(process.cwd(), "public");
const outputPath = resolve(process.cwd(), "docs/health-library-image-backlog.json");
const csvPath = resolve(process.cwd(), "docs/health-library-image-backlog.csv");
const markdownPath = resolve(process.cwd(), "docs/health-library-image-backlog.md");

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
  missingImageMetadataRecords: records.filter((entry) => entry.assetState === "missing_metadata"),
  recordsNeedingCuration: records.filter((entry) => entry.curationStatus !== "complete"),
  records,
};

mkdirSync(resolve(process.cwd(), "docs"), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
writeFileSync(csvPath, imageBacklogToCsv(records), "utf8");
const missingImageRecords = report.missingImageMetadataRecords;
const markdownRows = missingImageRecords.map((entry) =>
  `| ${entry.collection} | ${entry.slug} | ${entry.label.replace(/\|/g, "\\|")} | ${entry.expectedPath} | Asset needed; add alt text, HTTPS source, license and attribution after selection |`
);
const markdown = [
  "# Health Library image curation backlog",
  "",
  `Generated: ${report.generatedAt}`,
  "",
  "> Editorial queue only. Do not invent image assets, source URLs, license terms, creator credits, or alt text. A recorded value is not automatically verified. Image assets require a separate suitability review before use in medical education.",
  "",
  "## Summary",
  "",
  `- Total catalogue records: ${report.summary.totalRecords}`,
  `- Records with no image metadata: ${report.summary.missingImageMetadata}`,
  `- Existing assets needing metadata curation: ${report.summary.metadataIncomplete}`,
  `- Image reviews pending or incomplete: ${report.summary.pendingImageReview}`,
  `- Image reviews approved with reviewer details: ${report.summary.approvedImageReview}`,
  `- Image reviews rejected: ${report.summary.rejectedImageReview}`,
  `- Records needing any curation: ${report.summary.recordsNeedingCuration}`,
  "",
  "## By collection",
  "",
  "| Collection | Total | Missing image | Existing asset | Metadata incomplete |",
  "|---|---:|---:|---:|---:|",
  ...Object.entries(report.summaryByCollection).map(([collection, summary]) =>
    `| ${collection} | ${summary.totalRecords} | ${summary.missingImageMetadata} | ${summary.presentAssets} | ${summary.metadataIncomplete} |`
  ),
  "",
  "## Records needing an image asset",
  "",
  "| Collection | Slug | Record | Expected local path | Curation action |",
  "|---|---|---|---|---|",
  ...markdownRows,
  "",
  "## Image acceptance checklist",
  "",
  "- [ ] Confirm the visual is relevant, accurate, non-misleading and appropriate for the specific record.",
  "- [ ] Prefer original or appropriately licensed educational artwork; do not use random stock images as clinical depictions.",
  "- [ ] Record the original HTTPS source page (not just a copied image URL).",
  "- [ ] Record the exact license and required creator/organization attribution.",
  "- [ ] Write concise, factual alt text that describes the image without implying diagnosis or clinical certainty.",
  "- [ ] Record imageReviewStatus=APPROVED only after a qualified reviewer actually assesses suitability.",
  "- [ ] Record the reviewer identity, professional credentials, verified registration reference and review date; never invent them.",
  "- [ ] Have a qualified reviewer assess clinical suitability before publication.",
  "- [ ] Verify mobile crop, readability, loading, and fallback behavior.",
  "",
].join("\n");
writeFileSync(markdownPath, markdown, "utf8");
console.log(`Wrote ${records.length} Health Library image records to JSON and CSV.`);
console.log(`Wrote ${missingImageRecords.length} missing-image tasks to docs/health-library-image-backlog.md`);
console.log(JSON.stringify(report.summary, null, 2));
if (report.summary.invalidPaths > 0 || report.summary.missingFiles > 0) {
  console.error("Image backlog generation found invalid or broken local asset references.");
  process.exitCode = 1;
}
