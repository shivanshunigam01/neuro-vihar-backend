const router = require('express').Router();
const faq = require('../controllers/faqController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.get('/public', faq.listPublic);

// Admin
router.get('/', protect, adminOnly, faq.list);
router.get('/:id', protect, adminOnly, faq.getById);
router.post('/', protect, adminOnly, faq.create);
router.put('/:id', protect, adminOnly, faq.update);
router.delete('/:id', protect, adminOnly, faq.remove);

module.exports = router;
