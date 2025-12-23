const crypto = require('crypto');

const attachRequestId = (req, res, next) => {
  req.requestId = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
  res.setHeader('x-request-id', req.requestId);
  next();
};

module.exports = { attachRequestId };
