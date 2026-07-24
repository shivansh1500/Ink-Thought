const express = require('express');
const router = express.Router();
const {
  getBlogs,
  getMyBlogs,
  getBlogByIdOrSlug,
  createBlog,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');
const { getCommentsByBlog, createComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { validateBlog } = require('../middleware/validate');

router.get('/', getBlogs);
router.get('/user/me', protect, getMyBlogs);
router.get('/:idOrSlug', getBlogByIdOrSlug);

router.post('/', protect, upload.single('coverImage'), validateBlog, createBlog);
router.put('/:id', protect, upload.single('coverImage'), updateBlog);
router.delete('/:id', protect, deleteBlog);

// Comments sub-routes
router.get('/:blogId/comments', getCommentsByBlog);
router.post('/:blogId/comments', protect, createComment);

module.exports = router;
