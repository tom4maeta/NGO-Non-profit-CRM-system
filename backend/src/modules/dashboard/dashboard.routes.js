const router = require('express').Router();
const { auth } = require('../../config/middleware/auth');
const controller = require('./dashboard.controller');
router.get('/stats', auth, controller.stats);
module.exports = router;