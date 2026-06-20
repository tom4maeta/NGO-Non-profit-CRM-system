const router = require('express').Router();
const { auth, authorize } = require('../../config/middleware/auth');
const validate = require('../../config/middleware/validate');
const { contactValidation } = require('./contacts.validation');
const controller = require('./contacts.controller');

router.get('/', auth, controller.list);
router.get('/:id', auth, controller.getById);
router.post('/', auth, authorize('admin','manager'), contactValidation, validate, controller.create);
router.put('/:id', auth, authorize('admin','manager'), contactValidation, validate, controller.update);
router.delete('/:id', auth, authorize('admin'), controller.delete);

module.exports = router;