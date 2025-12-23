const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const dashboard = require('../controllers/dashboardController');

router.get('/summary', protect, adminOnly, dashboard.summary);

module.exports = router;
