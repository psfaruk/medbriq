export type HealthLibraryProgressInput = {
  articles: readonly { category: string }[];
  symptoms: readonly unknown[];
  equipment: readonly unknown[];
};

export const HEALTH_LIBRARY_TARGETS = [
  { key: "conditions", label: "Diseases & conditions", target: 150 },
  { key: "symptoms", label: "Symptoms & signs", target: 100 },
  { key: "equipment", label: "Medical equipment", target: 100 },
  { key: "tests", label: "Tests, scans & reports", target: 100 },
  { key: "careProcesses", label: "Care processes", target: 50 },
] as const;

export function calculateHealthLibraryProgress(input: HealthLibraryProgressInput) {
  const counts = {
    conditions: input.articles.filter((item) => item.category === "medical-conditions").length,
    symptoms: input.symptoms.length,
    equipment: input.equipment.length,
    tests: input.articles.filter((item) => item.category === "medical-tests").length,
    careProcesses: input.articles.filter((item) => item.category === "care-processes").length,
  };
  const targetTotal = HEALTH_LIBRARY_TARGETS.reduce((sum, item) => sum + item.target, 0);
  const publishedTotal = Object.values(counts).reduce((sum, value) => sum + value, 0);
  return {
    targetTotal,
    publishedTotal,
    progressPercent: Math.min(100, Math.round((publishedTotal / targetTotal) * 100)),
    collections: HEALTH_LIBRARY_TARGETS.map((item) => ({
      ...item,
      published: counts[item.key],
      remaining: Math.max(0, item.target - counts[item.key]),
      progressPercent: Math.min(100, Math.round((counts[item.key] / item.target) * 100)),
    })),
  };
}
