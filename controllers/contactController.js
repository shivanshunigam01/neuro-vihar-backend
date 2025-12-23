const ContactMessage = require('../models/ContactMessage');
const crud = require('./_crudFactory');

exports.createPublic = crud.create(ContactMessage);
exports.list = crud.list(ContactMessage);
exports.getById = crud.getById(ContactMessage);
exports.create = crud.create(ContactMessage);
exports.update = crud.update(ContactMessage);
exports.remove = crud.remove(ContactMessage);
