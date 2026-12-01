import { existsSync } from "node:fs";
import { inspectImageAsset, type ImageState } from "./health-library-image-audit";

export type ImageMetadataInput = {
  slug: string;
  title?: string;
  name?: string;
  titleBn?: string | null;
  nameBn?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  imageSourceUrl?: string | null;
  imageLicense?: string | null;
  imageAttribution?: string | null;
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  imageReviewedBy?: string | null;
  imageReviewerCredentials?: string | null;
  imageReviewerRegistrationNumber?: string | null;
  imageReviewedAt?: string | null;
};

export type ImageBacklogEntry = {
  collection: string;
  slug: string;
  label: string;
  labelBn: string | null;
  assetState: ImageState;
  imagePath: string | null;
  expectedPath: string;
  altTextStatus: "provided" | "missing" | "not_applicable";
  sourceStatus: "recorded" | "missing" | "invalid" | "not_applicable";
  licenseStatus: "recorded" | "missing" | "not_applicable";
  attributionStatus: "recorded" | "missing" | "not_applicable";
  curationStatus: "asset_needed" | "metadata_needed" | "complete";
  imageReviewStatus: "pending" | "approved" | "rejected" | "incomplete" | "not_applicable";
  sourceUrl: string | null;
  license: string | null;
  attribution: string | null;
};

export function buildImageBacklogEntry(
  collection: string,
  entry: ImageMetadataInput,
  publicRoot: string,
  fileExists: (path: string) => boolean = existsSync,
): ImageBacklogEntry {
  const hasImage = Boolean(entry.image?.trim());
  const recorded = (value: string | null | undefined) => Boolean(value?.trim());
  const sourceUrl = entry.imageSourceUrl?.trim() ?? "";
  const reviewStatus = entry.imageReviewStatus ?? "PENDING";
  const reviewerDetailsComplete = recorded(entry.imageReviewedBy)
    && recorded(entry.imageReviewerCredentials)
    && recorded(entry.imageReviewerRegistrationNumber)
    && Boolean(entry.imageReviewedAt && Number.isFinite(Date.parse(entry.imageReviewedAt)));
  const imageReviewStatus: ImageBacklogEntry["imageReviewStatus"] = !hasImage
    ? "not_applicable"
    : reviewStatus === "REJECTED"
      ? "rejected"
      : reviewStatus === "APPROVED" && reviewerDetailsComplete
        ? "approved"
        : reviewStatus === "APPROVED"
          ? "incomplete"
          : "pending";
  let validHttpsSource = false;
  if (sourceUrl) {
    try {
      validHttpsSource = new URL(sourceUrl).protocol === "https:";
    } catch {
      validHttpsSource = false;
    }
  }
  return {
    collection,
    slug: entry.slug,
    label: entry.title ?? entry.name ?? entry.slug,
    labelBn: entry.titleBn ?? entry.nameBn ?? null,
    assetState: inspectImageAsset(entry.image, publicRoot, fileExists),
    imagePath: hasImage ? entry.image!.trim() : null,
    expectedPath: hasImage
      ? entry.image!.trim()
      : `/images/library/${collection}/${entry.slug}.png`,
    altTextStatus: !hasImage ? "not_applicable" : recorded(entry.imageAlt) ? "provided" : "missing",
    sourceStatus: !hasImage ? "not_applicable" : !sourceUrl ? "missing" : validHttpsSource ? "recorded" : "invalid",
    licenseStatus: !hasImage ? "not_applicable" : recorded(entry.imageLicense) ? "recorded" : "missing",
    attributionStatus: !hasImage ? "not_applicable" : recorded(entry.imageAttribution) ? "recorded" : "missing",
    curationStatus: !hasImage || inspectImageAsset(entry.image, publicRoot, fileExists) !== "present"
      ? "asset_needed"
      : (!recorded(entry.imageAlt) || !validHttpsSource || !recorded(entry.imageLicense) || !recorded(entry.imageAttribution) || imageReviewStatus !== "approved")
        ? "metadata_needed"
        : "complete",
    imageReviewStatus,
    sourceUrl: sourceUrl || null,
    license: entry.imageLicense?.trim() || null,
    attribution: entry.imageAttribution?.trim() || null,
  };
}

export function summarizeImageBacklog(entries: ImageBacklogEntry[]) {
  return {
    totalRecords: entries.length,
    recordsNeedingCuration: entries.filter((entry) => entry.curationStatus !== "complete").length,
    assetsNeeded: entries.filter((entry) => entry.curationStatus === "asset_needed").length,
    metadataIncomplete: entries.filter((entry) => entry.curationStatus === "metadata_needed").length,
    pendingImageReview: entries.filter((entry) => entry.imageReviewStatus === "pending" || entry.imageReviewStatus === "incomplete").length,
    approvedImageReview: entries.filter((entry) => entry.imageReviewStatus === "approved").length,
    rejectedImageReview: entries.filter((entry) => entry.imageReviewStatus === "rejected").length,
    presentAssets: entries.filter((entry) => entry.assetState === "present").length,
    missingImageMetadata: entries.filter((entry) => entry.assetState === "missing_metadata").length,
    invalidPaths: entries.filter((entry) => entry.assetState === "invalid_path").length,
    missingFiles: entries.filter((entry) => entry.assetState === "missing_file").length,
    missingAltText: entries.filter((entry) => entry.altTextStatus === "missing").length,
    missingSource: entries.filter((entry) => entry.sourceStatus === "missing").length,
    invalidSourceUrls: entries.filter((entry) => entry.sourceStatus === "invalid").length,
    missingLicense: entries.filter((entry) => entry.licenseStatus === "missing").length,
    missingAttribution: entries.filter((entry) => entry.attributionStatus === "missing").length,
  };
}

export function summarizeImageBacklogByCollection(entries: ImageBacklogEntry[]) {
  const grouped = new Map<string, ImageBacklogEntry[]>();
  for (const entry of entries) {
    const current = grouped.get(entry.collection) ?? [];
    current.push(entry);
    grouped.set(entry.collection, current);
  }
  return Object.fromEntries(
    [...grouped.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([collection, items]) => [collection, summarizeImageBacklog(items)]),
  );
}

/** CSV is deliberately explicit: recorded metadata is not proof of verification. */
export function imageBacklogToCsv(entries: ImageBacklogEntry[]): string {
  const columns: (keyof ImageBacklogEntry)[] = [
    "collection", "slug", "label", "labelBn", "curationStatus", "assetState",
    "imagePath", "expectedPath", "altTextStatus", "sourceStatus", "sourceUrl",
    "imageReviewStatus", "licenseStatus", "license", "attributionStatus", "attribution",
  ];
  const escape = (value: unknown) => {
    const text = value == null ? "" : String(value);
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return [
    columns.join(","),
    ...entries.map((entry) => columns.map((column) => escape(entry[column])).join(",")),
  ].join("\n") + "\n";
}
