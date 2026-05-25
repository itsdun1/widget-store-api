export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

// BUG (seeded): floating-point arithmetic loses precision on decimal cents.
//   add 3.99 + 1.50 => expect 5.49, get 5.489999999999999 -> .toFixed(1) -> "5.4"
// The fix should switch to integer-cents arithmetic or a Money-like helper.
export function calculateCartTotal(items: CartItem[]): number {
  let totalCents = 0;
  for (const item of items) {
    const priceCents = Math.round(item.price * 100);
    totalCents += priceCents * item.quantity;
  }
  return totalCents / 100;
}
