const User = require('../models/User');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user (Public - ALWAYS creates role = 'USER')
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return next(new ApiError(400, 'User with this email already exists'));
    }

    // Security rule: Public registration ALWAYS creates role = 'USER'.
    // Client-supplied role parameters are strictly ignored.
    const user = await User.create({
      name,
      email,
      password,
      role: 'USER'
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json(
      new ApiResponse(
        201,
        {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          bio: user.bio,
          token
        },
        'User registered successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token (Verifies email, password, and selected role)
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return next(new ApiError(401, 'Invalid email or password'));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return next(new ApiError(401, 'Invalid email or password'));
    }

    // Role Verification: Verify selected role matches stored database role
    const selectedRole = role || 'USER';
    if (user.role !== selectedRole) {
      return next(new ApiError(403, 'Invalid role selected.'));
    }

    const token = generateToken(user._id, user.role);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          bio: user.bio,
          token
        },
        'Logged in successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return next(new ApiError(404, 'User not found'));
    }
    res.status(200).json(new ApiResponse(200, user, 'Current user retrieved'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe
};
