const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");
require("dotenv").config();

let token, eventId;

beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/eventhive_test");
  // register an organiser and grab their token for protected routes
  const res = await request(app).post("/api/auth/register")
    .send({ name: "Org", email: "org@example.com", password: "pass1234", role: "organiser" });
  token = res.body.token;
});
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("Event API", () => {
  test("creates an event when authorised", async () => {
    const res = await request(app).post("/api/events")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Summit", description: "Tech", date: "2026-07-01", location: "Auckland", capacity: 50 });
    expect(res.statusCode).toBe(201);
    eventId = res.body._id;
  });

  test("blocks event creation without a token", async () => {
    const res = await request(app).post("/api/events")
      .send({ title: "X", description: "Y", date: "2026-07-01", location: "Z", capacity: 10 });
    expect(res.statusCode).toBe(401);
  });

  test("gets all events (public)", async () => {
    const res = await request(app).get("/api/events");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("updates the event", async () => {
    const res = await request(app).put(`/api/events/${eventId}`)
      .set("Authorization", `Bearer ${token}`).send({ capacity: 80 });
    expect(res.statusCode).toBe(200);
    expect(res.body.capacity).toBe(80);
  });

  test("deletes the event", async () => {
    const res = await request(app).delete(`/api/events/${eventId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});