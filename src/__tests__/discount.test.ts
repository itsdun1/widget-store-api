import { applyDiscount } from "../discount";

describe("applyDiscount", () => {
  it("returns subtotal unchanged when code is missing (issue #8)", () => {
    const subtotal = 100;
    const total = applyDiscount(subtotal, undefined as any);
    expect(total).toBe(subtotal);
  });
});

