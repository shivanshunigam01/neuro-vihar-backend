const asyncHandler = require('../utils/asyncHandler');
const Otp = require('../models/Otp');

const generateCode = (len) => {
  const digits = '0123456789';
  let out = '';
  for (let i = 0; i < len; i++) out += digits[Math.floor(Math.random() * digits.length)];
  return out;
};

// POST /api/otp/request  { target: phone/email }
exports.requestOtp = asyncHandler(async (req, res) => {
  const { target } = req.body;
  if (!target) {
    res.status(400);
    throw new Error('target is required');
  }

  const length = parseInt(process.env.OTP_LENGTH || '6', 10);
  const ttlMinutes = parseInt(process.env.OTP_TTL_MINUTES || '10', 10);

  const code = generateCode(length);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

  await Otp.create({ target, code, expiresAt });

  // MVP: return OTP for testing (replace with SMS/Email integration later)
  res.json({
    success: true,
    message: 'OTP generated (MVP returns code in response). Replace with SMS/WhatsApp later.',
    data: { target, code, expiresAt },
  });
});

// POST /api/otp/verify { target, code }
exports.verifyOtp = asyncHandler(async (req, res) => {
  const { target, code } = req.body;
  if (!target || !code) {
    res.status(400);
    throw new Error('target and code required');
  }

  const otp = await Otp.findOne({ target, code, consumed: false }).sort({ createdAt: -1 });
  if (!otp) {
    res.status(400);
    throw new Error('Invalid OTP');
  }
  if (otp.expiresAt < new Date()) {
    res.status(400);
    throw new Error('OTP expired');
  }

  otp.consumed = true;
  await otp.save();

  res.json({ success: true, message: 'OTP verified' });
});
