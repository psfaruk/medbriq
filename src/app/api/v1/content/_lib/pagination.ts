export type ArticlePagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export function articlePageWindow(
  pageParam: string | null,
  limitParam: string | null,
  total: number
): { start: number; end: number; pagination: ArticlePagination } {
  const requestedPage = Number(pageParam ?? 1);
  const requestedLimit = Number(limitParam ?? 24);
  const safePage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit =
    Number.isSafeInteger(requestedLimit) && requestedLimit > 0
      ? Math.min(60, requestedLimit)
      : 24;
  const safeTotal = Number.isSafeInteger(total) && total > 0 ? total : 0;
  const totalPages = Math.max(1, Math.ceil(safeTotal / limit));
  const page = Math.min(safePage, totalPages);
  const start = (page - 1) * limit;

  return {
    start,
    end: start + limit,
    pagination: {
      page,
      limit,
      total: safeTotal,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1 && safeTotal > 0,
    },
  };
}
