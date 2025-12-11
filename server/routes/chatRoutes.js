const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

router.post('/', optionalProtect, chatController.handleChat);
router.get('/history', protect, chatController.getChatHistory);

module.exports = router;