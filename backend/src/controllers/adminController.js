const User = require('../models/User');
const Blog = require('../models/Blog');
const Category = require('../models/Category');
const Comment = require('../models/Comment');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalBlogs = await Blog.countDocuments({});
    const totalCategories = await Category.countDocuments({});
    const totalComments = await Comment.countDocuments({});

    const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(5).select('-password');
    const recentBlogs = await Blog.find({})
      .populate('author', 'name email')
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          counts: {
            users: totalUsers,
            blogs: totalBlogs,
            categories: totalCategories,
            comments: totalComments
          },
          recentUsers,
          recentBlogs
        },
        'Admin stats fetched successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users for admin management
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 }).select('-password');
    res.status(200).json(new ApiResponse(200, users, 'Users fetched successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['USER', 'ADMIN'].includes(role)) {
      return next(new ApiError(400, 'Invalid role specified'));
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    user.role = role;
    await user.save();

    res.status(200).json(new ApiResponse(200, { _id: user._id, role: user.role }, 'User role updated successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }

    // Prevent self deletion
    if (user._id.equals(req.user._id)) {
      return next(new ApiError(400, 'Cannot delete your own admin account'));
    }

    await user.deleteOne();
    // Clean up user's blogs and comments
    await Blog.deleteMany({ author: user._id });
    await Comment.deleteMany({ user: user._id });

    res.status(200).json(new ApiResponse(200, {}, 'User and associated data deleted successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all blogs for admin management
// @route   GET /api/admin/blogs
// @access  Private/Admin
const getAllBlogsAdmin = async (req, res, next) => {
  try {
    const blogs = await Blog.find({})
      .populate('author', 'name email')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });

    res.status(200).json(new ApiResponse(200, blogs, 'Admin blogs fetched successfully'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllBlogsAdmin
};
