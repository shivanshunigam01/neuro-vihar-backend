const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const asyncHandler = require('../utils/asyncHandler');
const crud = require('./_crudFactory');

exports.subscribe = asyncHandler(async (req, res) => {
  const { email, name } = req.body;
  if (!email) {
    res.status(400);
    throw new Error('email required');
  }
  const existing = await NewsletterSubscriber.findOne({ email });
  if (existing) {
    existing.status = 'subscribed';
    if (name) existing.name = name;
    await existing.save();
    return res.json({ success: true, data: existing, message: 'Already subscribed' });
  }
  const created = await NewsletterSubscriber.create({ email, name });
  res.status(201).json({ success: true, data: created });
});

exports.list = crud.list(NewsletterSubscriber);
exports.getById = crud.getById(NewsletterSubscriber);
exports.create = crud.create(NewsletterSubscriber);
exports.update = crud.update(NewsletterSubscriber);
exports.remove = crud.remove(NewsletterSubscriber);
