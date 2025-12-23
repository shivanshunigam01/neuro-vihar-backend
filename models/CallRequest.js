const mongoose = require('mongoose');

const callRequestSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    phone: { type: String, trim: true, required: true, index: true },
    preferredTime: { type: String, trim: true },
    message: { type: String, trim: true },
    status: { type: String, enum: ['new', 'scheduled', 'done'], default: 'new', index: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CallRequest', callRequestSchema);
