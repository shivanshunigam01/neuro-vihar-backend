const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    phone: { type: String, trim: true, required: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    location: { type: String, trim: true },
    doctor: { type: String, trim: true },
    service: { type: String, trim: true },
    message: { type: String, trim: true },
    sourcePage: { type: String, trim: true }, // e.g. /contact, /appointment
    sourceType: { type: String, trim: true, default: 'website' }, // website, landing, whatsapp etc.
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
