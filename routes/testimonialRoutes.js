const router = require('express').Router();
const t = require('../controllers/testimonialController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.get('/public', t.listPublic);

// Admin
router.get('/', protect, adminOnly, t.list);
router.get('/:id', protect, adminOnly, t.getById);
router.post('/', protect, adminOnly, t.create);
router.put('/:id', protect, adminOnly, t.update);
router.delete('/:id', protect, adminOnly, t.remove);

module.exports = router;
