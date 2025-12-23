const asyncHandler = require('../utils/asyncHandler');
const VisitorEvent = require('../models/VisitorEvent');

// POST /api/track/visit
// Frontend should call on each page load:
// { visitorId, path, referrer, screen, language }
exports.trackVisit = asyncHandler(async (req, res) => {
  const { visitorId, path, referrer, screen, language, country, city } = req.body || {};

  if (!path) {
    res.status(400);
    throw new Error('path is required');
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress;

  const userAgent = req.headers['user-agent'];

  const doc = await VisitorEvent.create({
    visitorId: visitorId || null,
    ip,
    userAgent,
    path,
    referrer: referrer || null,
    screen: screen || null,
    language: language || null,
    country: country || null,
    city: city || null,
    eventType: 'pageview',
    createdAt: new Date(),
  });

  res.status(201).json({ success: true, data: { id: doc._id } });
});
