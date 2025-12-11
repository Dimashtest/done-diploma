const express = require('express');
const router = express.Router();
const gymController = require('../controllers/gymController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', gymController.getAllGyms);

// для авторизованных
router.post('/book', protect, gymController.bookGym);

// для админа (Создание и Удаление)
router.post('/', protect, restrictTo('admin'), upload.single('image'), gymController.createGym);
router.delete('/:id', protect, restrictTo('admin'), gymController.deleteGym);

module.exports = router;