const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    condition: { type: String, trim: true },
    review: { type: String, trim: true, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    imageUrl: { type: String, trim: true },
    isActive: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
