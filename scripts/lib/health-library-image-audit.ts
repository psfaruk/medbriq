import { existsSync } from "node:fs";
import { relative, resolve, sep } from "node:path";

export type ImageState = "present" | "missing_metadata" | "invalid_path" | "missing_file";

export function inspectImageAsset(
  image: string | null | undefined,
  publicRoot: string,
  fileExists: (path: string) => boolean = existsSync,
): ImageState {
  if (!image?.trim()) return "missing_metadata";
  if (
    !image.startsWith("/images/library/") ||
    image.includes("\\") ||
    image.includes("?") ||
    image.includes("#") ||
    image.includes("%")
  ) {
    return "invalid_path";
  }

  const libraryRoot = resolve(publicRoot, "images", "library");
  const assetPath = resolve(publicRoot, image.slice(1));
  const fromLibrary = relative(libraryRoot, assetPath);
  if (
    !fromLibrary ||
    fromLibrary === "." ||
    fromLibrary === ".." ||
    fromLibrary.startsWith(`..${sep}`) ||
    fromLibrary.startsWith(sep)
  ) {
    return "invalid_path";
  }

  return fileExists(assetPath) ? "present" : "missing_file";
}
