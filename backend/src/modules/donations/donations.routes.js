const router = require('express').Router();
const { auth, authorize } = require('../../config/middleware/auth');
const validate = require('../../config/middleware/validate');
const { donationValidation } = require('./donations.validation');
const controller = require('./donations.controller');

router.post('/', auth, authorize('admin','manager'), donationValidation, validate, controller.create);
router.get('/', auth, controller.list);

module.exports = router;