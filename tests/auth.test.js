const request = require("supertest");
const app = require("../app");

describe("Auth Endpoints", () => {
  test("Signup works", async () => {
    const res = await request(app)
      .post("/api/auth/signup")
      .send({
        first_name: "Ade",
        last_name: "Bisi",
        email: "ade@example.com",
        password: "password123"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.user.email).toBe("ade@example.com");
  });

  test("Signin returns token", async () => {
    await request(app).post("/api/auth/signup").send({
      first_name: "Anu",
      last_name: "Oluwa",
      email: "anu@example.com",
      password: "password123"
    });

    const res = await request(app)
      .post("/api/auth/signin")
      .send({
        email: "anu@example.com",
        password: "password123"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
