const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const partnerController = require('../controllers/partnerController');
const postController = require('../controllers/postController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

// все роуты здесь защищены (Admin only)
router.use(protect); 
router.use(restrictTo('admin'));

router.get('/partners', partnerController.getAllRequests);
router.delete('/partners/:id', partnerController.deleteRequest);

router.get('/bookings', adminController.getAllBookings);
router.delete('/bookings/:id', adminController.deleteBooking);

router.get('/subscribers', adminController.getSubscribers);
router.post('/subscribers/:id/cancel', adminController.cancelSubscription);

router.get('/posts', adminController.getAllPosts);
router.delete('/posts/:id', adminController.deletePost);

module.exports = router;