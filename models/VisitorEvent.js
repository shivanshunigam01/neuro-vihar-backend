const mongoose = require('mongoose');

const visitorEventSchema = new mongoose.Schema(
  {
    visitorId: { type: String, trim: true, index: true }, // stored in localStorage by frontend
    ip: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    path: { type: String, trim: true, index: true },
    referrer: { type: String, trim: true },
    screen: { type: String, trim: true }, // e.g. 1366x768
    language: { type: String, trim: true },
    country: { type: String, trim: true },
    city: { type: String, trim: true },
    eventType: { type: String, trim: true, default: 'pageview', index: true },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false }
);

visitorEventSchema.index({ createdAt: 1 });

module.exports = mongoose.model('VisitorEvent', visitorEventSchema);
