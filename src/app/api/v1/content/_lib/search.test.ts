import { describe, expect, test } from "bun:test";
import { matchesSearchTerms } from "./search";

describe("Health Library search terms", () => {
  test("matches English aliases without case sensitivity", () => {
    expect(matchesSearchTerms(["ECG", "electrocardiogram"], "ecg")).toBe(true);
  });

  test("matches Bangla aliases", () => {
    expect(matchesSearchTerms(["উচ্চ রক্তচাপ", "হাই ব্লাড প্রেসার"], "রক্তচাপ")).toBe(true);
  });

  test("matches body systems and specialties", () => {
    expect(matchesSearchTerms(["cardiovascular", "Cardiology"], "cardio")).toBe(true);
  });

  test("empty queries match all items", () => {
    expect(matchesSearchTerms(["MRI"], " ")).toBe(true);
  });
});
