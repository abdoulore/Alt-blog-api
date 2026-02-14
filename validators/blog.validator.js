const Joi = require("joi");

const createBlogSchema = Joi.object({
  title: Joi.string().trim().min(3).required(),
  description: Joi.string().allow("").optional(),
  tags: Joi.array().items(Joi.string().trim()).default([]),
  body: Joi.string().min(1).required()
});

const updateBlogSchema = Joi.object({
  title: Joi.string().trim().min(3).optional(),
  description: Joi.string().allow("").optional(),
  tags: Joi.array().items(Joi.string().trim()).optional(),
  body: Joi.string().min(1).optional()
}).min(1);


module.exports = { createBlogSchema, updateBlogSchema };
