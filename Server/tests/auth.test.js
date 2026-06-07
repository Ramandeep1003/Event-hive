const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
require("dotenv").config();

// Use a SEPARATE test database so we never wipe real data.
beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/eventhive_test");
});
afterAll(async () => {
  await mongoose.connection.dropDatabase(); // clean up
  await mongoose.connection.close();
});

describe("Auth API", () => {
  const user = { name: "Test", email: "test@example.com", password: "pass1234", role: "organiser" };

  test("registers a new user and returns a token", async () => {
    const res = await request(app).post("/api/auth/register").send(user);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.email).toBe(user.email);
  });

  test("rejects duplicate email", async () => {
    const res = await request(app).post("/api/auth/register").send(user);
    expect(res.statusCode).toBe(409);
  });

  test("logs in with correct credentials", async () => {
    const res = await request(app).post("/api/auth/login")
      .send({ email: user.email, password: user.password });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("rejects wrong password", async () => {
    const res = await request(app).post("/api/auth/login")
      .send({ email: user.email, password: "wrong" });
    expect(res.statusCode).toBe(401);
  });
});