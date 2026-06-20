const { body } = require('express-validator');

exports.contactValidation = [
  body('contact_type_id').isInt(),
  body('email').optional().isEmail(),
];