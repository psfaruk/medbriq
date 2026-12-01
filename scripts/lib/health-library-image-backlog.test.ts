import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { buildImageBacklogEntry, imageBacklogToCsv, summarizeImageBacklog, summarizeImageBacklogByCollection } from "./health-library-image-backlog";

const publicRoot = join("/repo", "public");

describe("buildImageBacklogEntry", () => {
  test("creates a curation task without inventing source, license, or alt text", () => {
    const item = buildImageBacklogEntry("articles", {
      slug: "hand-hygiene",
      title: "Hand Hygiene",
    }, publicRoot);
    expect(item.assetState).toBe("missing_metadata");
    expect(item.expectedPath).toBe("/images/library/articles/hand-hygiene.png");
    expect(item.curationStatus).toBe("asset_needed");
    expect(item.altTextStatus).toBe("not_applicable");
    expect(item.sourceStatus).toBe("not_applicable");
    expect(item.licenseStatus).toBe("not_applicable");
    expect(item.sourceUrl).toBeNull();
  });

  test("flags missing provenance and alt text for an existing image", () => {
    const item = buildImageBacklogEntry("symptoms", {
      slug: "fever",
      title: "Fever",
      image: "/images/library/symptoms/fever.png",
    }, publicRoot, () => true);
    expect(item.assetState).toBe("present");
    expect(item.altTextStatus).toBe("missing");
    expect(item.sourceStatus).toBe("missing");
    expect(item.licenseStatus).toBe("missing");
    expect(item.attributionStatus).toBe("missing");
    expect(item.curationStatus).toBe("metadata_needed");
  });

  test("records explicitly supplied provenance without treating it as verified", () => {
    const item = buildImageBacklogEntry("equipment", {
      slug: "thermometer",
      name: "Thermometer",
      image: "/images/library/equipment/thermometer.png",
      imageAlt: "A digital thermometer",
      imageSourceUrl: "https://example.org/source",
      imageLicense: "CC BY 4.0",
      imageAttribution: "Example creator",
      imageReviewStatus: "APPROVED",
      imageReviewedBy: "Qualified reviewer",
      imageReviewerCredentials: "Registered medical professional",
      imageReviewerRegistrationNumber: "VERIFIED-REG-001",
      imageReviewedAt: "2026-11-30T10:00:00.000Z",
    }, publicRoot, () => true);
    expect(item.altTextStatus).toBe("provided");
    expect(item.sourceStatus).toBe("recorded");
    expect(item.sourceUrl).toBe("https://example.org/source");
    expect(item.licenseStatus).toBe("recorded");
    expect(item.attributionStatus).toBe("recorded");
    expect(item.curationStatus).toBe("complete");
  });
});

describe("summarizeImageBacklog", () => {
  test("counts asset and editorial metadata gaps separately", () => {
    const entries = [
      buildImageBacklogEntry("articles", { slug: "a" }, publicRoot),
      buildImageBacklogEntry("symptoms", { slug: "b", image: "/images/library/symptoms/b.png" }, publicRoot, () => true),
    ];
    expect(summarizeImageBacklog(entries)).toEqual({
      totalRecords: 2,
      recordsNeedingCuration: 2,
      assetsNeeded: 1,
      metadataIncomplete: 1,
      pendingImageReview: 1,
      approvedImageReview: 0,
      rejectedImageReview: 0,
      presentAssets: 1,
      missingImageMetadata: 1,
      invalidPaths: 0,
      missingFiles: 0,
      missingAltText: 1,
      missingSource: 1,
      invalidSourceUrls: 0,
      missingLicense: 1,
      missingAttribution: 1,
    });
  });
});

test("summarizes image work separately for each collection", () => {
  const entries = [
    buildImageBacklogEntry("articles", { slug: "a" }, publicRoot),
    buildImageBacklogEntry("symptoms", { slug: "b" }, publicRoot),
    buildImageBacklogEntry("symptoms", { slug: "c", image: "/images/library/symptoms/c.png" }, publicRoot, () => true),
  ];
  const result = summarizeImageBacklogByCollection(entries);
  expect(result.articles.totalRecords).toBe(1);
  expect(result.articles.missingImageMetadata).toBe(1);
  expect(result.symptoms.totalRecords).toBe(2);
  expect(result.symptoms.presentAssets).toBe(1);
  expect(result.symptoms.missingImageMetadata).toBe(1);
});

test("flags non-HTTPS or malformed image source URLs", () => {
  const insecure = buildImageBacklogEntry("articles", {
    slug: "insecure",
    image: "/images/library/articles/insecure.png",
    imageSourceUrl: "http://example.org/image",
  }, publicRoot, () => true);
  const malformed = buildImageBacklogEntry("articles", {
    slug: "malformed",
    image: "/images/library/articles/malformed.png",
    imageSourceUrl: "not a URL",
  }, publicRoot, () => true);
  expect(insecure.sourceStatus).toBe("invalid");
  expect(malformed.sourceStatus).toBe("invalid");
  expect(summarizeImageBacklog([insecure, malformed]).invalidSourceUrls).toBe(2);
});

test("exports a standards-friendly CSV with escaped labels and curation fields", () => {
  const item = buildImageBacklogEntry("articles", {
    slug: "comma",
    title: 'A title, with "quoted" text\ncontinued',
  }, publicRoot);
  const csv = imageBacklogToCsv([item]);
  expect(csv.startsWith("collection,slug,label,labelBn,curationStatus")).toBe(true);
  expect(csv).toContain('"A title, with ""quoted"" text\ncontinued"');
  expect(csv.endsWith("\n")).toBe(true);
  expect(csv).not.toContain("\\n");
});

test("keeps image review pending until reviewer identity, credentials and date exist", () => {
  const incompleteApproval = buildImageBacklogEntry("articles", {
    slug: "review-pending",
    image: "/images/library/articles/review-pending.png",
    imageAlt: "A neutral educational diagram",
    imageSourceUrl: "https://example.org/source",
    imageLicense: "CC BY 4.0",
    imageAttribution: "Creator",
    imageReviewStatus: "APPROVED",
    imageReviewedBy: "Qualified reviewer",
    imageReviewerCredentials: "Registered medical professional",
    imageReviewerRegistrationNumber: "VERIFIED-REG-001",
    imageReviewedAt: "2026-11-30T10:00:00.000Z",
  }, publicRoot, () => true);
  const rejected = buildImageBacklogEntry("articles", {
    slug: "rejected",
    image: "/images/library/articles/rejected.png",
    imageReviewStatus: "REJECTED",
  }, publicRoot, () => true);
  expect(incompleteApproval.imageReviewStatus).toBe("incomplete");
  expect(incompleteApproval.curationStatus).toBe("metadata_needed");
  expect(rejected.imageReviewStatus).toBe("rejected");
  expect(summarizeImageBacklog([incompleteApproval, rejected]).rejectedImageReview).toBe(1);
});
