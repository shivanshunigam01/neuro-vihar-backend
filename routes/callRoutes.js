const router = require('express').Router();
const c = require('../controllers/callController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.post('/', c.createPublic);

// Admin
router.get('/', protect, adminOnly, c.list);
router.get('/:id', protect, adminOnly, c.getById);
router.post('/admin', protect, adminOnly, c.create);
router.put('/:id', protect, adminOnly, c.update);
router.delete('/:id', protect, adminOnly, c.remove);

module.exports = router;
