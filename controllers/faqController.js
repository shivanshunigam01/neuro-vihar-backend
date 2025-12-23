const Faq = require('../models/Faq');
const crud = require('./_crudFactory');

exports.listPublic = crud.list(Faq, { filter: () => ({ isActive: true }), sort: { order: 1, createdAt: -1 } });
exports.list = crud.list(Faq);
exports.getById = crud.getById(Faq);
exports.create = crud.create(Faq);
exports.update = crud.update(Faq);
exports.remove = crud.remove(Faq);
