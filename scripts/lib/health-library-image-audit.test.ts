import { describe, expect, test } from "bun:test";
import { join, resolve } from "node:path";
import { inspectImageAsset } from "./health-library-image-audit";

const publicRoot = resolve("/repo", "public");
const validImage = "/images/library/articles/example.png";

describe("inspectImageAsset", () => {
  test("classifies absent metadata without treating it as a broken reference", () => {
    expect(inspectImageAsset(undefined, publicRoot)).toBe("missing_metadata");
    expect(inspectImageAsset("  ", publicRoot)).toBe("missing_metadata");
  });

  test("accepts an existing image inside the library directory", () => {
    expect(
      inspectImageAsset(validImage, publicRoot, (path) => path === join(publicRoot, "images/library/articles/example.png")),
    ).toBe("present");
  });

  test("reports a valid library path whose file does not exist", () => {
    expect(inspectImageAsset(validImage, publicRoot, () => false)).toBe("missing_file");
  });

  test.each([
    "https://example.com/image.png",
    "/images/other/image.png",
    "/images/library/../private/image.png",
    "/images/library/articles/../../private.png",
    "/images/library/articles/image.png?size=large",
    "/images/library/articles/image.png#preview",
    "/images/library/articles%2Fsecret.png",
    "/images\\library\\articles\\image.png",
  ])("rejects unsafe or unsupported path: %s", (image) => {
    expect(inspectImageAsset(image, publicRoot, () => true)).toBe("invalid_path");
  });
});
