const ApiError = require('../utils/apiError');

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !name.trim()) {
    return next(new ApiError(400, 'Name is required'));
  }
  if (!email || !email.trim()) {
    return next(new ApiError(400, 'Email is required'));
  }
  if (!password || password.length < 6) {
    return next(new ApiError(400, 'Password must be at least 6 characters long'));
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !email.trim()) {
    return next(new ApiError(400, 'Email is required'));
  }
  if (!password) {
    return next(new ApiError(400, 'Password is required'));
  }
  next();
};

const validateBlog = (req, res, next) => {
  const { title, content, category } = req.body;
  if (!title || !title.trim()) {
    return next(new ApiError(400, 'Blog title is required'));
  }
  if (!content || !content.trim()) {
    return next(new ApiError(400, 'Blog content is required'));
  }
  if (!category) {
    return next(new ApiError(400, 'Category ID is required'));
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateBlog
};
