export function normalizeRelatedSlugs(value: string | null): string[] {
  if (value === null || value.length > 1200) return [];
  return [...new Set(
    value
      .split(",")
      .map((slug) => slug.trim())
      .filter((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
  )].slice(0, 6);
}

export function selectRelatedItems<T extends { slug: string }>(
  requestedSlugs: string[],
  publishedItems: T[]
): T[] {
  const bySlug = new Map(publishedItems.map((item) => [item.slug, item]));
  return requestedSlugs
    .map((slug) => bySlug.get(slug))
    .filter((item): item is T => item !== undefined);
}
