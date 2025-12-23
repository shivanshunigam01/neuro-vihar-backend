const Medicine = require('../models/Medicine');
const crud = require('./_crudFactory');

exports.listPublic = crud.list(Medicine, { filter: () => ({ isActive: true }), sort: { createdAt: -1 } });
exports.list = crud.list(Medicine);
exports.getById = crud.getById(Medicine);
exports.create = crud.create(Medicine);
exports.update = crud.update(Medicine);
exports.remove = crud.remove(Medicine);
