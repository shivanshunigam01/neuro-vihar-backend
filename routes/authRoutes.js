const router = require('express').Router();
const { register, login, me } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Create first admin (MVP). You can disable after first user created.
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, me);

module.exports = router;
