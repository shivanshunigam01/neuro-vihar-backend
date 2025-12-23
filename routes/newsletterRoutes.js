const router = require('express').Router();
const newsletter = require('../controllers/newsletterController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.post('/subscribe', newsletter.subscribe);

// Admin
router.get('/', protect, adminOnly, newsletter.list);
router.get('/:id', protect, adminOnly, newsletter.getById);
router.post('/', protect, adminOnly, newsletter.create);
router.put('/:id', protect, adminOnly, newsletter.update);
router.delete('/:id', protect, adminOnly, newsletter.remove);

module.exports = router;
