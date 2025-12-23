const CallRequest = require('../models/CallRequest');
const crud = require('./_crudFactory');

exports.createPublic = crud.create(CallRequest);
exports.list = crud.list(CallRequest);
exports.getById = crud.getById(CallRequest);
exports.create = crud.create(CallRequest);
exports.update = crud.update(CallRequest);
exports.remove = crud.remove(CallRequest);
