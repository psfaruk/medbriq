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
