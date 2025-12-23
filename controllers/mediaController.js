
const Media = require('../models/Media');
const asyncHandler = require('../utils/asyncHandler');
const crud = require('./_crudFactory');

exports.create = asyncHandler(async (req, res) => {
  const media = await Media.create(req.body);
  res.status(201).json({ success: true, data: media });
});

exports.list = crud.list(Media);
exports.getById = crud.getById(Media);
exports.update = crud.update(Media);
exports.remove = crud.remove(Media);

exports.listPublic = crud.list(Media, {
  filter: () => ({ isActive: true }),
  sort: { createdAt: -1 },
});
