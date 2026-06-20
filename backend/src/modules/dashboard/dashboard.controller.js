const service = require('./dashboard.service');

exports.stats = async (req, res, next) => {
  try {
    const data = await service.getStats();
    res.json(data);
  } catch (err) { next(err); }
};