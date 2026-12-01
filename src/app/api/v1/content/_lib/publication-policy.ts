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
  /**
   * Provenance class. "PROJECT_ORIGINAL_AI" marks original artwork generated
   * in-house for this repository, where the project is the creator and rights
   * holder; such assets are served with a clear "AI-generated illustrative
   * artwork" label and documented licence/attribution/source. Any other value
   * (or omission) keeps the full independent reviewer gate below.
   */
  imageOrigin?: "PROJECT_ORIGINAL_AI" | "THIRD_PARTY" | null;
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  imageReviewedBy?: string | null;
  imageReviewerCredentials?: string | null;
  imageReviewerRegistrationNumber?: string | null;
  imageReviewedAt?: string | null;
};

function hasHttpsSource(input: PublicImageReviewInput): boolean {
  try {
    const source = new URL(input.imageSourceUrl ?? "");
    return source.protocol === "https:" && Boolean(source.hostname);
  } catch {
    return false;
  }
}

/**
 * Medical-library visuals are independently reviewed from their accompanying
 * text. A source URL or a PUBLISHED article alone never authorizes an image.
 *
 * Original in-house AI-generated illustrative artwork (imageOrigin
 * "PROJECT_ORIGINAL_AI") is exempt from the external reviewer identity
 * requirement because its creator, licence and source are the project itself
 * and are recorded in the content module; it is always served with a visible
 * "AI-generated illustrative artwork" credit. An explicit REJECTED review
 * still hides any asset.
 */
export function canServeImageAsset(input: PublicImageReviewInput): boolean {
  if (!input.image?.trim()) return false;
  if (input.imageReviewStatus === "REJECTED") return false;
  if (!input.imageAlt?.trim() || !input.imageLicense?.trim() || !input.imageAttribution?.trim()) return false;
  if (!hasHttpsSource(input)) return false;

  if (input.imageOrigin === "PROJECT_ORIGINAL_AI") {
    return true;
  }

  if (input.imageReviewStatus !== "APPROVED") return false;
  if (!input.imageReviewedBy?.trim() || !input.imageReviewerCredentials?.trim() || !input.imageReviewerRegistrationNumber?.trim()) return false;
  return Boolean(input.imageReviewedAt && Number.isFinite(Date.parse(input.imageReviewedAt)));
}
