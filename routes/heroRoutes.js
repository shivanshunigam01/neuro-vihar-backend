const router = require('express').Router();
const hero = require('../controllers/heroController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.get('/active', hero.getActive);

// Admin
router.get('/', protect, adminOnly, hero.list);
router.get('/:id', protect, adminOnly, hero.getById);
router.post('/', protect, adminOnly, hero.create);
router.put('/:id', protect, adminOnly, hero.update);
router.delete('/:id', protect, adminOnly, hero.remove);

module.exports = router;
