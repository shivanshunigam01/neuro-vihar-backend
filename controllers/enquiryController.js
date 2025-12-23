const Enquiry = require('../models/Enquiry');
const crud = require('./_crudFactory');

// Public create (from website)
exports.createPublic = async (req, res, next) => {
  try {
    const payload = {
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      location: req.body.location,
      doctor: req.body.doctor,
      service: req.body.service,
      message: req.body.message,
      sourcePage: req.body.sourcePage,
      sourceType: req.body.sourceType || 'website',
    };

    const item = await Enquiry.create(payload);
    res.status(201).json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
};

// Admin CRUD
exports.list = crud.list(Enquiry);
exports.getById = crud.getById(Enquiry);
exports.create = crud.create(Enquiry);
exports.update = crud.update(Enquiry);
exports.remove = crud.remove(Enquiry);
