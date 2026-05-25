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
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return Number(total.toFixed(1));
}
