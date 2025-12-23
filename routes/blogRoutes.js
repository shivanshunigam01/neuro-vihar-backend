const router = require('express').Router();
const blog = require('../controllers/blogController');
const { protect, adminOnly } = require('../middleware/auth');

// Public
router.get('/public', blog.listPublic);
router.get('/public/slug/:slug', blog.getBySlugPublic);

// Admin
router.get('/', protect, adminOnly, blog.list);
router.get('/:id', protect, adminOnly, blog.getById);
router.post('/', protect, adminOnly, blog.create);
router.put('/:id', protect, adminOnly, blog.update);
router.delete('/:id', protect, adminOnly, blog.remove);

module.exports = router;
