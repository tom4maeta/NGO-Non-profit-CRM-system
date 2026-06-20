const { body } = require('express-validator');

exports.donationValidation = [
  body('contact_id').isInt(),
  body('amount').isDecimal({ decimal_digits: '0,2' }),
  body('donation_date').isDate(),
  body('payment_method').optional().isIn(['cash','check','credit_card','bank_transfer','online']),
];