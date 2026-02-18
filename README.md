# Blogging API

A REST API for creating and reading blogs with authentication and MongoDB.

Live URL: https://altblogapi-579e733f6de2.herokuapp.com


## Features:

User signup and login : JWT auth (1hr expiry)

Create, edit, publish, delete blogs

Draft to published lifecycle

Public blog listing with pagination

Search and ordering support

Automated tests with Jest

## Endpoints:

### Auth:

POST /api/auth/signup : Register user

POST /api/auth/signin : Login and get token

### Blogs:

POST /api/blogs : Create blog (auth)

PATCH /api/blogs/:id/publish : Publish blog (auth)

PATCH /api/blogs/:id : Update blog (auth)

DELETE /api/blogs/:id : Delete blog (auth)

GET /api/blogs : Public blogs

GET /api/blogs/:id : Single blog

GET /api/blogs/me : My blogs (auth)

## Query Parameters

### Pagination

page (default: 1)

limit (default: 20)

Example:
GET /api/blogs?page=2&limit=10

### Search

title

tags

author

#### Example:

GET /api/blogs?title=node

### Ordering

order_by = read_count | reading_time | timestamp

order = asc | desc

#### Example:

GET /api/blogs?order_by=read_count&order=desc

