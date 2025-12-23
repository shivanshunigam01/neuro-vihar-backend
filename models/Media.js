
const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    type: { type: String, enum: ['image', 'video'], required: true, index: true },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    folder: { type: String, default: 'neurovihar' },
    format: { type: String },
    bytes: { type: Number },
    width: { type: Number },
    height: { type: Number },
    duration: { type: Number },
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Media', mediaSchema);
