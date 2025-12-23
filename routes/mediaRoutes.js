
const router = require('express').Router();
const media = require('../controllers/mediaController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/public', media.listPublic);

router.get('/', protect, adminOnly, media.list);
router.get('/:id', protect, adminOnly, media.getById);
router.post('/', protect, adminOnly, media.create);
router.put('/:id', protect, adminOnly, media.update);
router.delete('/:id', protect, adminOnly, media.remove);

module.exports = router;
