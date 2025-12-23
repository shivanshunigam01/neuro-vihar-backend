const LandingLead = require('../models/LandingLead');
const crud = require('./_crudFactory');

exports.createPublic = crud.create(LandingLead);
exports.list = crud.list(LandingLead);
exports.getById = crud.getById(LandingLead);
exports.create = crud.create(LandingLead);
exports.update = crud.update(LandingLead);
exports.remove = crud.remove(LandingLead);
