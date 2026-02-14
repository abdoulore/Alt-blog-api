const Blog = require("../models/Blog");
const { calculateReadingTime } = require("../utils/readingTime");

async function createBlog(req, res) {
  const { title, description, tags, body } = req.body;

  const blog = await Blog.create({
    title,
    description,
    tags,
    body,
    author: req.user.id,
    state: "draft",
    read_count: 0,
    reading_time: calculateReadingTime(body),
    timestamp: new Date()
  });

  return res.status(201).json({
    message: "Blog created successfully",
    blog
  });
}

async function publishBlog(req, res) {
  const { id } = req.params;

  const blog = await Blog.findOne({ _id: id, author: req.user.id });

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  blog.state = "published";
  await blog.save();

  return res.status(200).json({
    message: "Blog published successfully",
    blog
  });
}

async function updateBlog(req, res) {
  const { id } = req.params;
  const { title, description, tags, body } = req.body;

  const blog = await Blog.findOne({ _id: id, author: req.user.id });

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  if (title !== undefined) blog.title = title;
  if (description !== undefined) blog.description = description;
  if (tags !== undefined) blog.tags = tags;

  if (body !== undefined) {
    blog.body = body;
    blog.reading_time = calculateReadingTime(body);
  }

  await blog.save();

  return res.status(200).json({
    message: "Blog updated successfully",
    blog
  });
}

async function getPublishedBlog(req, res) {
  const { id } = req.params;

  const blog = await Blog.findOneAndUpdate(
    { _id: id, state: "published" },
    { $inc: { read_count: 1 } },
    { new: true }
  ).populate("author", "first_name last_name email");

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  return res.status(200).json({
    blog
  });
}

async function deleteBlog(req, res) {
  const { id } = req.params;

  const deleted = await Blog.findOneAndDelete({
    _id: id,
    author: req.user.id
  });

  if (!deleted) {
    return res.status(404).json({ message: "Blog not found" });
  }

  return res.status(200).json({
    message: "Blog deleted successfully"
  });
}

async function listPublishedBlogs(req, res) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.max(1, parseInt(req.query.limit) || 20);
  const skip = (page - 1) * limit;

  const { title, tags, author, order_by, order } = req.query;

  const filter = { state: "published" };

  // Search by title
  if (title) {
    filter.title = new RegExp(title, "i");
  }

  // Search by tags
  if (tags) {
    filter.tags = new RegExp(tags, "i");
  }

  // Search by author name
  if (author) {
    const users = await require("../models/User").find({
      $or: [
        { first_name: new RegExp(author, "i") },
        { last_name: new RegExp(author, "i") }
      ]
    }).select("_id");

    filter.author = { $in: users.map(u => u._id) };
  }

  // Sorting
  const allowedSortFields = ["read_count", "reading_time", "timestamp"];
  const sortField = allowedSortFields.includes(order_by)
    ? order_by
    : "timestamp";

  const sortOrder = order === "asc" ? 1 : -1;

  const total = await Blog.countDocuments(filter);

  const blogs = await Blog.find(filter)
    .populate("author", "first_name last_name email")
    .sort({ [sortField]: sortOrder })
    .skip(skip)
    .limit(limit);

  return res.status(200).json({
    page,
    limit,
    total,
    total_pages: Math.ceil(total / limit),
    blogs
  });
}
async function listMyBlogs(req, res) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.max(1, parseInt(req.query.limit) || 20);
  const skip = (page - 1) * limit;

  const filter = { author: req.user.id };

  if (req.query.state && ["draft", "published"].includes(req.query.state)) {
    filter.state = req.query.state;
  }

  const total = await Blog.countDocuments(filter);

  const blogs = await Blog.find(filter)
    .sort({ timestamp: -1 })
    .skip(skip)
    .limit(limit);

  return res.status(200).json({
    page,
    limit,
    total,
    total_pages: Math.ceil(total / limit),
    blogs
  });
}








module.exports = {
  createBlog,
  publishBlog,
  updateBlog,
  getPublishedBlog,
  deleteBlog,
  listPublishedBlogs,
  listMyBlogs
};

