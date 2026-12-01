import { describe, expect, test } from "bun:test";
import { canPublishContent, canServeImageAsset, isPubliclyServed } from "./publication-policy";

describe("health library publication policy", () => {
  test("only the PUBLISHED workflow state is eligible for public serving", () => {
    for (const status of ["DRAFT", "EDITOR_REVIEW", "MEDICAL_REVIEW", "APPROVED"] as const) {
      expect(canPublishContent(status)).toBe(false);
      expect(isPubliclyServed(status, true)).toBe(false);
      expect(isPubliclyServed(status, undefined)).toBe(false);
    }
    expect(canPublishContent("PUBLISHED")).toBe(true);
  });

  test("an override can hide published content but cannot promote draft content", () => {
    expect(isPubliclyServed("PUBLISHED", undefined)).toBe(true);
    expect(isPubliclyServed("PUBLISHED", true)).toBe(true);
    expect(isPubliclyServed("PUBLISHED", false)).toBe(false);
    expect(isPubliclyServed("DRAFT", true)).toBe(false);
  });
});

describe("Health Library image publication gate", () => {
  const reviewedImage = {
    image: "/images/library/articles/example.png",
    imageAlt: "An educational diagram of a body system",
    imageSourceUrl: "https://example.org/original-asset",
    imageLicense: "CC BY 4.0",
    imageAttribution: "Example creator",
    imageReviewStatus: "APPROVED" as const,
    imageReviewedBy: "Qualified reviewer",
    imageReviewerCredentials: "Registered medical professional",
    imageReviewerRegistrationNumber: "VERIFIED-REG-001",
    imageReviewedAt: "2026-11-30T10:00:00.000Z",
  };

  test("serves an image only after independent review and complete provenance", () => {
    expect(canServeImageAsset(reviewedImage)).toBe(true);
  });

  test("does not serve an image with pending or rejected review", () => {
    expect(canServeImageAsset({ ...reviewedImage, imageReviewStatus: "PENDING" })).toBe(false);
    expect(canServeImageAsset({ ...reviewedImage, imageReviewStatus: "REJECTED" })).toBe(false);
  });

  test("requires alt text, source, license, attribution and reviewer details", () => {
    for (const field of [
      "imageAlt",
      "imageSourceUrl",
      "imageLicense",
      "imageAttribution",
      "imageReviewedBy",
      "imageReviewerCredentials",
      "imageReviewerRegistrationNumber",
      "imageReviewedAt",
    ] as const) {
      expect(canServeImageAsset({ ...reviewedImage, [field]: "" })).toBe(false);
    }
  });

  test("rejects non-HTTPS source URLs and invalid review dates", () => {
    expect(canServeImageAsset({ ...reviewedImage, imageSourceUrl: "http://example.org/image" })).toBe(false);
    expect(canServeImageAsset({ ...reviewedImage, imageReviewedAt: "not-a-date" })).toBe(false);
  });

  test("does not treat text publication as image approval", () => {
    expect(canServeImageAsset({ image: reviewedImage.image, imageReviewStatus: "PENDING" })).toBe(false);
  });
});
