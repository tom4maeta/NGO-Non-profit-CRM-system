const { body } = require('express-validator');

exports.registerValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('first_name').notEmpty().trim(),
  body('last_name').notEmpty().trim(),
  body('role_id').isInt({ min: 1 }),
];

exports.loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];