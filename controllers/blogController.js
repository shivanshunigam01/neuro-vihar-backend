const Blog = require('../models/Blog');
const asyncHandler = require('../utils/asyncHandler');
const crud = require('./_crudFactory');

// Public list only published
exports.listPublic = crud.list(Blog, {
  filter: () => ({ status: 'published' }),
  sort: { publishedAt: -1, createdAt: -1 },
});

exports.getBySlugPublic = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' });
  if (!blog) {
    res.status(404);
    throw new Error('Not found');
  }
  res.json({ success: true, data: blog });
});

// Admin CRUD
exports.list = crud.list(Blog);
exports.getById = crud.getById(Blog);
exports.create = asyncHandler(async (req, res) => {
  const payload = req.body;
  if (payload.status === 'published' && !payload.publishedAt) payload.publishedAt = new Date();
  const created = await Blog.create(payload);
  res.status(201).json({ success: true, data: created });
});
exports.update = asyncHandler(async (req, res) => {
  const payload = req.body;
  if (payload.status === 'published' && !payload.publishedAt) payload.publishedAt = new Date();
  const updated = await Blog.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
  if (!updated) {
    res.status(404);
    throw new Error('Not found');
  }
  res.json({ success: true, data: updated });
});
exports.remove = crud.remove(Blog);
