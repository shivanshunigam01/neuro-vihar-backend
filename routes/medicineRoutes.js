const router = require('express').Router();
const m = require('../controllers/medicineController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.get('/public', m.listPublic);

// Admin
router.get('/', protect, adminOnly, m.list);
router.get('/:id', protect, adminOnly, m.getById);
router.post('/', protect, adminOnly, m.create);
router.put('/:id', protect, adminOnly, m.update);
router.delete('/:id', protect, adminOnly, m.remove);

module.exports = router;
