const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// POST /api/auth/register (MVP) - create first admin
exports.register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  const exists = await User.findOne({
    $or: [
      ...(email ? [{ email }] : []),
      ...(phone ? [{ phone }] : []),
    ],
  });

  if (exists) {
    res.status(400);
    throw new Error('User already exists with this email/phone');
  }

  const user = await User.create({ name, email, phone, password, role: 'admin' });
  const token = signToken(user._id);

  res.status(201).json({
    success: true,
    data: { user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role }, token },
  });
});

// POST /api/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { email, phone, password } = req.body;

  if (!password || (!email && !phone)) {
    res.status(400);
    throw new Error('Provide password and email or phone');
  }

  const user = await User.findOne(email ? { email } : { phone });
  if (!user) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  const ok = await user.matchPassword(password);
  if (!ok) {
    res.status(401);
    throw new Error('Invalid credentials');
  }

  const token = signToken(user._id);

  res.json({
    success: true,
    data: { user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role }, token },
  });
});

// GET /api/auth/me
exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});
