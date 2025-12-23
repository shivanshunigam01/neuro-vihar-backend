const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema(
  {
    target: { type: String, required: true, index: true }, // phone or email
    code: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: true },
    consumed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL cleanup

module.exports = mongoose.model('Otp', otpSchema);
