// BUG (seeded): missing null/undefined check on `code`. Calling .toUpperCase()
//   on undefined throws TypeError at runtime in production.
// Also: doesn't validate `subtotal` is finite.
export function applyDiscount(subtotal: number, code: string | null | undefined): number {
  // Treat missing or empty codes as "no discount" and return subtotal unchanged.
  if (code == null || code.trim() === "") {
    return subtotal;
  }

  const normalized = code.toUpperCase();
  switch (normalized) {
    case "WELCOME10":
      return subtotal * 0.9;
    case "SAVE20":
      return subtotal * 0.8;
    default:
      return subtotal;
  }
}
