const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema(
  {
    headline: { type: String, trim: true, required: true },
    subHeadline: { type: String, trim: true },
    bullets: [{ type: String, trim: true }],
    primaryCtaText: { type: String, trim: true, default: 'Book Appointment' },
    primaryCtaLink: { type: String, trim: true, default: '/appointment' },
    secondaryCtaText: { type: String, trim: true, default: 'Call Now' },
    secondaryCtaLink: { type: String, trim: true, default: 'tel:+919031060905' },
    heroImageUrl: { type: String, trim: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hero', heroSchema);
