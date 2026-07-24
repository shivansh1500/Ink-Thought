const Comment = require('../models/Comment');
const Blog = require('../models/Blog');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

// @desc    Get comments for a blog post
// @route   GET /api/blogs/:blogId/comments
// @access  Public
const getCommentsByBlog = async (req, res, next) => {
  try {
    const { blogId } = req.params;
    const comments = await Comment.find({ blog: blogId })
      .populate('user', 'name avatar role')
      .sort({ createdAt: -1 });

    res.status(200).json(new ApiResponse(200, comments, 'Comments fetched successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Create a comment on a blog post
// @route   POST /api/blogs/:blogId/comments
// @access  Private
const createComment = async (req, res, next) => {
  try {
    const { blogId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      return next(new ApiError(400, 'Comment content is required'));
    }

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return next(new ApiError(404, 'Blog post not found'));
    }

    const comment = await Comment.create({
      content,
      blog: blogId,
      user: req.user._id
    });

    const populatedComment = await Comment.findById(comment._id).populate('user', 'name avatar role');

    res.status(201).json(new ApiResponse(201, populatedComment, 'Comment posted successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return next(new ApiError(404, 'Comment not found'));
    }

    // Must be comment author or ADMIN
    if (!comment.user.equals(req.user._id) && req.user.role !== 'ADMIN') {
      return next(new ApiError(403, 'Not authorized to delete this comment'));
    }

    await comment.deleteOne();
    res.status(200).json(new ApiResponse(200, {}, 'Comment deleted successfully'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCommentsByBlog,
  createComment,
  deleteComment
};
