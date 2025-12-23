const router = require('express').Router();
const landing = require('../controllers/landingLeadController');
const { protect, adminOnly } = require('../middleware/auth');

// Public landing leads
router.post('/', landing.createPublic);

// Admin
router.get('/', protect, adminOnly, landing.list);
router.get('/:id', protect, adminOnly, landing.getById);
router.post('/admin', protect, adminOnly, landing.create);
router.put('/:id', protect, adminOnly, landing.update);
router.delete('/:id', protect, adminOnly, landing.remove);

module.exports = router;
