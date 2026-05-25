import { applyDiscount } from "../discount";

describe("applyDiscount", () => {
  it("returns subtotal unchanged when code is missing (issue #5)", () => {
    const subtotal = 100;
    const code = undefined as any;
    const total = applyDiscount(subtotal, code);
    expect(total).toBe(100);
  });
});
