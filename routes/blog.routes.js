const router = require("express").Router();
const { createBlog, publishBlog, updateBlog, getPublishedBlog, deleteBlog, listPublishedBlogs, listMyBlogs } = require("../controllers/blog.controller");
const { auth } = require("../middleware/auth");
const { validate } = require("../middleware/validate");
const { createBlogSchema, updateBlogSchema } = require("../validators/blog.validator");

router.post("/", auth, validate(createBlogSchema), createBlog);

router.patch("/:id/publish", auth, publishBlog);

router.patch("/:id", auth, validate(updateBlogSchema), updateBlog);

router.delete("/:id", auth, deleteBlog);

router.get("/me", auth, listMyBlogs);

router.get("/", listPublishedBlogs);

router.get("/:id", getPublishedBlog);


module.exports = router;
