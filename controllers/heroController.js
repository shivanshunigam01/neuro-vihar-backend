const Hero = require('../models/Hero');
const crud = require('./_crudFactory');

exports.getActive = async (req, res, next) => {
  try {
    const hero = await Hero.findOne({ isActive: true }).sort({ updatedAt: -1 });
    res.json({ success: true, data: hero });
  } catch (e) {
    next(e);
  }
};

exports.list = crud.list(Hero);
exports.getById = crud.getById(Hero);
exports.create = crud.create(Hero);
exports.update = crud.update(Hero);
exports.remove = crud.remove(Hero);
