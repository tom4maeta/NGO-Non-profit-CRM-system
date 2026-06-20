const service = require('./donations.service');

exports.create = async (req, res, next) => {
  try {
    const donation = await service.create(req.body, req.user.id);
    res.status(201).json(donation);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const result = await service.list(req.query);
    res.json(result);
  } catch (err) { next(err); }
};