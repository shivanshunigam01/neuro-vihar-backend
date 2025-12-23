const router = require('express').Router();
const enquiry = require('../controllers/enquiryController');
const { protect, adminOnly } = require('../middleware/auth');

// Public create enquiry from website UI
router.post('/', enquiry.createPublic);

// Admin CRUD
router.get('/', protect, adminOnly, enquiry.list);
router.get('/:id', protect, adminOnly, enquiry.getById);
router.post('/admin', protect, adminOnly, enquiry.create);
router.put('/:id', protect, adminOnly, enquiry.update);
router.delete('/:id', protect, adminOnly, enquiry.remove);

module.exports = router;
