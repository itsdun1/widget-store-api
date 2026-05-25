import { calculateCartTotal } from "../cart";

describe("calculateCartTotal", () => {
  it("totals integer-priced items", () => {
    const total = calculateCartTotal([
      { id: 1, name: "a", price: 10, quantity: 2 },
      { id: 2, name: "b", price: 5, quantity: 1 },
    ]);
    expect(total).toBe(25);
  });

  // NOTE: regression test for the decimal-price bug is intentionally missing.
  // Surgeon should add it as part of the fix.
});
