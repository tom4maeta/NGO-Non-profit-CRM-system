const contactService = require('./contacts.service');

exports.list = async (req, res, next) => {
  try {
    const result = await contactService.list(req.query);
    res.json(result);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const contact = await contactService.getById(req.params.id);
    res.json(contact);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const contact = await contactService.create(req.body, req.user.id);
    res.status(201).json(contact);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const contact = await contactService.update(req.params.id, req.body);
    res.json(contact);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    await contactService.softDelete(req.params.id);
    res.json({ message: 'Contact deleted' });
  } catch (err) { next(err); }
};