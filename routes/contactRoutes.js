const router = require('express').Router();
const contact = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.post('/', contact.createPublic);

// Admin
router.get('/', protect, adminOnly, contact.list);
router.get('/:id', protect, adminOnly, contact.getById);
router.post('/admin', protect, adminOnly, contact.create);
router.put('/:id', protect, adminOnly, contact.update);
router.delete('/:id', protect, adminOnly, contact.remove);

module.exports = router;
