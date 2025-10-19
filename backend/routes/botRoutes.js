const express = require('express');
const router = express.Router();
const { triggerBot } = require('../controllers/botController');
const { protect, admin } = require('../middleware/authMiddleware');

// @route   POST /api/bot/run/:id
// @desc    Trigger the bot to process a specific application
// @access  Private/Admin
router.post('/run/:id', protect, admin, triggerBot);

module.exports = router;
