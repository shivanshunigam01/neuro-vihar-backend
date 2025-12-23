const router = require('express').Router();
const upload = require('../middleware/uploadMiddleware');
const { protect, adminOnly } = require('../middleware/auth');
const { uploadSingle } = require('../controllers/uploadController');

// Admin only upload (Cloudinary)
router.post('/single', protect, adminOnly, upload.single('file'), uploadSingle);

module.exports = router;
