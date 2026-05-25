import request from "supertest";
import { app } from "../index";

// NOTE: using the real PRODUCTS defined in src/index.ts via the running app.

describe("GET /products/search", () => {
  it("returns matching products for q=widget (happy path)", async () => {
    const res = await request(app).get("/products/search").query({ q: "widget" });
    expect(res.status).toBe(200);
    expect(res.body.query).toBe("widget");
    expect(res.body.total).toBeGreaterThan(0);
    expect(res.body.items.length).toBeGreaterThan(0);
    for (const item of res.body.items) {
      expect(item.name.toLowerCase()).toContain("widget");
    }
  });

  it("handles case-insensitive queries (q=WIDGET)", async () => {
    const res = await request(app).get("/products/search").query({ q: "WIDGET" });
    expect(res.status).toBe(200);
    expect(res.body.query).toBe("WIDGET");
    expect(res.body.total).toBeGreaterThan(0);
    for (const item of res.body.items) {
      expect(item.name.toLowerCase()).toContain("widget");
    }
  });

  it("matches partial substrings (q=idg)", async () => {
    const res = await request(app).get("/products/search").query({ q: "idg" });
    expect(res.status).toBe(200);
    expect(res.body.query).toBe("idg");
    expect(res.body.total).toBeGreaterThan(0);
    for (const item of res.body.items) {
      expect(item.name.toLowerCase()).toContain("idg");
    }
  });

  it("supports pagination with page=2&size=5", async () => {
    const res = await request(app)
      .get("/products/search")
      .query({ q: "widget", page: 2, size: 5 });

    expect(res.status).toBe(200);
    expect(res.body.page).toBe(2);
    expect(res.body.items.length).toBe(5);

    // Ensure we are getting items 6-10 from the global PRODUCTS list
    const ids = res.body.items.map((i: any) => i.id);
    expect(ids).toEqual([6, 7, 8, 9, 10]);
  });

  it("returns 400 for empty q", async () => {
    const res = await request(app).get("/products/search").query({ q: "" });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "q parameter required" });
  });

  it("returns 400 for whitespace-only q", async () => {
    const res = await request(app).get("/products/search").query({ q: "   " });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "q parameter required" });
  });

  it("returns empty items and total=0 when no matches", async () => {
    const res = await request(app)
      .get("/products/search")
      .query({ q: "no-such-product" });
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(0);
    expect(res.body.items).toEqual([]);
  });
});
