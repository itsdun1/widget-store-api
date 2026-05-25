import request from "supertest";
import { app } from "../index";

// issue #11 regression: missing or empty discount code should not crash
// and should return the subtotal unchanged.
describe("POST /checkout/discount", () => {
  it("returns subtotal unchanged when code is missing (issue #11)", async () => {
    const response = await request(app)
      .post("/checkout/discount")
      .send({ subtotal: 100 });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ total: 100 });
  });

  it("returns subtotal unchanged when code is empty string (issue #11)", async () => {
    const response = await request(app)
      .post("/checkout/discount")
      .send({ subtotal: 100, code: "" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ total: 100 });
  });
});
