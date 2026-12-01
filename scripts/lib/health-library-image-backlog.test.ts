import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { buildImageBacklogEntry, summarizeImageBacklog } from "./health-library-image-backlog";

const publicRoot = join("/repo", "public");

describe("buildImageBacklogEntry", () => {
  test("creates a curation task without inventing source, license, or alt text", () => {
    const item = buildImageBacklogEntry("articles", {
      slug: "hand-hygiene",
      title: "Hand Hygiene",
    }, publicRoot);
    expect(item.assetState).toBe("missing_metadata");
    expect(item.expectedPath).toBe("/images/library/articles/hand-hygiene.png");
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
    }, publicRoot, () => true);
    expect(item.altTextStatus).toBe("provided");
    expect(item.sourceStatus).toBe("recorded");
    expect(item.licenseStatus).toBe("recorded");
    expect(item.attributionStatus).toBe("recorded");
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
      presentAssets: 1,
      missingImageMetadata: 1,
      invalidPaths: 0,
      missingFiles: 0,
      missingAltText: 1,
      missingSource: 1,
      missingLicense: 1,
      missingAttribution: 1,
    });
  });
});
