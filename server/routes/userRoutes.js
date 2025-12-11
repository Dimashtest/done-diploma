const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const gymController = require('../controllers/gymController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.put('/profile', protect, userController.updateProfile);
router.put('/password', protect, userController.changePassword);
router.post('/avatar', protect, upload.single('avatar'), userController.uploadAvatar);

router.post('/subscribe', protect, userController.subscribe);
router.get('/bookings', protect, gymController.getMyBookings);
router.delete('/bookings/:id', protect, gymController.deleteBooking);

module.exports = router;