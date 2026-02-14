const request = require("supertest");
const app = require("../app");

async function createPublishedBlog() {
  await request(app).post("/api/auth/signup").send({
    first_name: "Mark",
    last_name: "King",
    email: "mark@test.com",
    password: "password123"
  });

  const login = await request(app).post("/api/auth/signin").send({
    email: "mark@test.com",
    password: "password123"
  });

  const token = login.body.token;

  const created = await request(app)
    .post("/api/blogs")
    .set("Authorization", `Bearer ${token}`)
    .send({
      title: "Public Blog",
      body: "Public content"
    });

  const id = created.body.blog._id;

  await request(app)
    .patch(`/api/blogs/${id}/publish`)
    .set("Authorization", `Bearer ${token}`);

  return id;
}

describe("Public Blog Endpoints", () => {
  test("List published blogs", async () => {
    await createPublishedBlog();

    const res = await request(app).get("/api/blogs");

    expect(res.statusCode).toBe(200);
    expect(res.body.blogs.length).toBe(1);
  });

  test("GET single blog increments read_count", async () => {
    const id = await createPublishedBlog();

    const first = await request(app).get(`/api/blogs/${id}`);
    const second = await request(app).get(`/api/blogs/${id}`);

    expect(second.body.blog.read_count).toBe(2);
  });
});
