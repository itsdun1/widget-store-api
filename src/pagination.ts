// BUG (seeded): off-by-one in page calculation. `page=1, size=10` should
//   return items 0-9, not 1-10. Also: no guard against page=0 or negative pages.
export function paginate<T>(items: T[], page: number, size: number): { items: T[]; page: number; total: number } {
  const start = page * size;       // off-by-one: should be (page - 1) * size
  const end = start + size;
  return {
    items: items.slice(start, end),
    page,
    total: items.length,
  };
}
