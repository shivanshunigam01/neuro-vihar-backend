const asyncHandler = require('../utils/asyncHandler');
const { buildPagination } = require('../utils/pagination');

exports.list = (Model, opts = {}) =>
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = buildPagination(req.query);
    const filter = opts.filter ? opts.filter(req) : {};
    const sort = opts.sort || { createdAt: -1 };

    const [items, total] = await Promise.all([
      Model.find(filter).sort(sort).skip(skip).limit(limit),
      Model.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: items,
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  });

exports.getById = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error('Not found');
    }
    res.json({ success: true, data: item });
  });

exports.create = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, data: item });
  });

exports.update = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) {
      res.status(404);
      throw new Error('Not found');
    }
    res.json({ success: true, data: item });
  });

exports.remove = (Model) =>
  asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error('Not found');
    }
    res.json({ success: true, message: 'Deleted' });
  });
