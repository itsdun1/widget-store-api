import { calculateCartTotal, CartItem } from "../src/cart";

// Issue #1 regression: decimal prices should sum correctly
// 3.99 + 1.50 => 5.49, not 5.4

describe("calculateCartTotal", () => {
  it("handles decimal prices without losing cents (issue #1)", () => {
    const items: CartItem[] = [
      { id: 1, name: "A", price: 3.99, quantity: 1 },
      { id: 2, name: "B", price: 1.5, quantity: 1 },
    ];

    const total = calculateCartTotal(items);

    expect(total).toBe(5.49);
  });
});
