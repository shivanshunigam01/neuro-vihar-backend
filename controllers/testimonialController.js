const Testimonial = require('../models/Testimonial');
const crud = require('./_crudFactory');

exports.listPublic = crud.list(Testimonial, { filter: () => ({ isActive: true }), sort: { order: 1, createdAt: -1 } });
exports.list = crud.list(Testimonial);
exports.getById = crud.getById(Testimonial);
exports.create = crud.create(Testimonial);
exports.update = crud.update(Testimonial);
exports.remove = crud.remove(Testimonial);
