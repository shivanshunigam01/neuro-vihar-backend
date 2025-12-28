const multer = require("multer");

// Memory storage => best for Cloudinary upload_stream
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  fileSize: 300 * 1024 * 1024, // 50MB (videos/images)
});

module.exports = upload;
