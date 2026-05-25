import express from "express";
import { calculateCartTotal, CartItem } from "./cart";
import { applyDiscount } from "./discount";
import { paginate } from "./pagination";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/cart/total", (req, res) => {
  const items: CartItem[] = req.body.items;
  res.json({ total: calculateCartTotal(items) });
});

app.post("/checkout/discount", (req, res) => {
  const { subtotal, code } = req.body;
  res.json({ total: applyDiscount(subtotal, code) });
});

app.get("/products", (req, res) => {
  const page = Number(req.query.page ?? 1);
  const size = Number(req.query.size ?? 10);
  res.json(paginate(PRODUCTS, page, size));
});

const PRODUCTS = Array.from({ length: 47 }, (_, i) => ({
  id: i + 1,
  name: `Widget #${i + 1}`,
  price: 9.99 + i * 0.5,
}));

if (require.main === module) {
  app.listen(3030, () => console.log("widget-store-api on :3030"));
}

export { app };
