const multer = require('multer');

// Memory storage => best for Cloudinary upload_stream
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB (videos/images)
});

module.exports = upload;
