const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', postController.getPosts);
router.post('/', protect, upload.single('image'), postController.createPost);

router.post('/:id/like', protect, postController.toggleLike);
router.post('/:id/view', postController.incrementView);

// комментарии
router.get('/:id/comments', postController.getComments);
router.post('/:id/comments', protect, postController.addComment);

module.exports = router;