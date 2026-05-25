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

app.get("/products/search", (req, res) => {
  const q = req.query.q;

  const { searchProducts } = require("./search");
  const page = Number(req.query.page ?? 1);
  const size = Number(req.query.size ?? 10);

  try {
    const result = searchProducts(PRODUCTS, q as string | undefined, page, size);
    return res.json(result);
  } catch (err: any) {
    if (err && err.message === "q parameter required") {
      return res.status(400).json({ error: "q parameter required" });
    }
    throw err;
  }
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
