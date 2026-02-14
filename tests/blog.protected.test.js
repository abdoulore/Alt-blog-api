const request = require("supertest");
const app = require("../app");

async function createUserAndLogin(email = "user@test.com") {
  await request(app).post("/api/auth/signup").send({
    first_name: "Test",
    last_name: "User",
    email,
    password: "password123"
  });

  const res = await request(app).post("/api/auth/signin").send({
    email,
    password: "password123"
  });

  return res.body.token;
}

describe("Protected Blog Endpoints", () => {
  test("Create blog requires auth", async () => {
    const res = await request(app)
      .post("/api/blogs")
      .send({
        title: "Unauthorized Blog",
        body: "Content"
      });

    expect(res.statusCode).toBe(401);
  });

  test("Owner can create blog", async () => {
    const token = await createUserAndLogin();

    const res = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "My Blog",
        body: "Some content"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.blog.state).toBe("draft");
  });
});
