const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    phone: { type: String, trim: true, required: true },
    email: { type: String, trim: true, lowercase: true },
    subject: { type: String, trim: true },
    message: { type: String, trim: true },
    status: { type: String, enum: ['new', 'replied', 'closed'], default: 'new', index: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactMessage', contactSchema);
