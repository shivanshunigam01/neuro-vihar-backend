const mongoose = require('mongoose');

const landingLeadSchema = new mongoose.Schema(
  {
    campaign: { type: String, trim: true, index: true },
    name: { type: String, trim: true },
    phone: { type: String, trim: true, required: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    location: { type: String, trim: true },
    message: { type: String, trim: true },
    utm: {
      source: String,
      medium: String,
      campaign: String,
      content: String,
      term: String,
    },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LandingLead', landingLeadSchema);
