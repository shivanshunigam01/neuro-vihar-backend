const router = require('express').Router();
const { trackVisit } = require('../controllers/trackController');

// Public endpoint for frontend analytics tracking
router.post('/visit', trackVisit);

module.exports = router;
