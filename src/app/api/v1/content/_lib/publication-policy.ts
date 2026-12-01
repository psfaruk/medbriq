import type { ContentStatus } from "@/content";

/**
 * Publication overrides may hide an already-published item, but must never
 * promote an item past its version-controlled editorial workflow.
 */
export function canPublishContent(status: ContentStatus): boolean {
  return status === "PUBLISHED";
}

export function isPubliclyServed(
  status: ContentStatus,
  override: boolean | undefined
): boolean {
  if (!canPublishContent(status)) return false;
  return override !== false;
}

export type PublicImageReviewInput = {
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

/**
 * Medical-library visuals are independently reviewed from their accompanying
 * text. A source URL or a PUBLISHED article alone never authorizes an image.
 */
export function canServeImageAsset(input: PublicImageReviewInput): boolean {
  if (!input.image?.trim()) return false;
  if (!input.imageAlt?.trim() || !input.imageLicense?.trim() || !input.imageAttribution?.trim()) return false;
  if (input.imageReviewStatus !== "APPROVED") return false;
  if (!input.imageReviewedBy?.trim() || !input.imageReviewerCredentials?.trim() || !input.imageReviewerRegistrationNumber?.trim()) return false;
  if (!input.imageReviewedAt || !Number.isFinite(Date.parse(input.imageReviewedAt))) return false;
  try {
    const source = new URL(input.imageSourceUrl ?? "");
    return source.protocol === "https:" && Boolean(source.hostname);
  } catch {
    return false;
  }
}
