const request = require("supertest");
const app = require("../src/app");

describe("Expense Tracker API", () => {
  let expenseId;

  test("GET / should return API message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Expense Tracker API is running");
  });

  test("POST /expenses should create an expense", async () => {
    const res = await request(app)
      .post("/expenses")
      .send({
        title: "Test Expense",
        amount: 100,
        category: "Food",
        date: "2026-08-01",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Expense");

    expenseId = res.body.id;
  });

  test("GET /expenses should return all expenses", async () => {
    const res = await request(app).get("/expenses");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("GET /expenses?category=Food should filter expenses", async () => {
    const res = await request(app).get("/expenses?category=Food");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("GET /expenses/total should calculate total", async () => {
    const res = await request(app).get("/expenses/total");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("total");
  });

  test("DELETE /expenses/:id should delete expense", async () => {
    const res = await request(app).delete(`/expenses/${expenseId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Expense deleted successfully.");
  });
});