const Blog = require('../models/Blog');
const Category = require('../models/Category');
const slugify = require('slugify');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');

// @desc    Get all blogs (with pagination, search, category filter)
// @route   GET /api/blogs
// @access  Public
const getBlogs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 6;
    const skip = (page - 1) * limit;

    const { search, category } = req.query;

    const query = { isPublished: true };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      // Find category by ID or Slug
      const categoryDoc = await Category.findOne({
        $or: [{ _id: category.match(/^[0-9a-fA-F]{24}$/) ? category : null }, { slug: category }]
      });

      if (categoryDoc) {
        query.category = categoryDoc._id;
      }
    }

    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .populate('author', 'name email avatar role')
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          blogs,
          pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
          }
        },
        'Blogs fetched successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get own blogs for logged in user
// @route   GET /api/blogs/user/me
// @access  Private
const getMyBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });

    res.status(200).json(new ApiResponse(200, blogs, 'My blogs fetched successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get blog by ID or Slug
// @route   GET /api/blogs/:idOrSlug
// @access  Public
const getBlogByIdOrSlug = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    const isId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);

    const query = isId ? { _id: idOrSlug } : { slug: idOrSlug };

    const blog = await Blog.findOne(query)
      .populate('author', 'name email avatar bio role')
      .populate('category', 'name slug description');

    if (!blog) {
      return next(new ApiError(404, 'Blog post not found'));
    }

    // Increment views count
    blog.views += 1;
    await blog.save();

    res.status(200).json(new ApiResponse(200, blog, 'Blog details fetched successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Create blog post
// @route   POST /api/blogs
// @access  Private
const createBlog = async (req, res, next) => {
  try {
    const { title, content, excerpt, category, tags } = req.body;

    if (!title || !content || !category) {
      return next(new ApiError(400, 'Title, content and category are required'));
    }

    let slug = slugify(title, { lower: true, strict: true });
    // Ensure slug uniqueness by appending timestamp if exists
    const existingBlog = await Blog.findOne({ slug });
    if (existingBlog) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    let coverImage = {
      url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
      public_id: ''
    };

    if (req.file) {
      let imageUrl = `/uploads/${req.file.filename}`;
      let publicId = '';

      if (process.env.CLOUDINARY_CLOUD_NAME) {
        try {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'blog_covers'
          });
          imageUrl = result.secure_url;
          publicId = result.public_id;
        } catch (cloudErr) {
          console.error('Cloudinary fallback to local disk:', cloudErr.message);
        }
      }

      coverImage = { url: imageUrl, public_id: publicId };
    }

    const parsedTags = Array.isArray(tags)
      ? tags
      : tags
      ? tags.split(',').map((t) => t.trim())
      : [];

    const blog = await Blog.create({
      title,
      slug,
      content,
      excerpt: excerpt || content.slice(0, 160) + '...',
      category,
      author: req.user._id,
      coverImage,
      tags: parsedTags
    });

    const populatedBlog = await Blog.findById(blog._id)
      .populate('author', 'name email avatar')
      .populate('category', 'name slug');

    res.status(201).json(new ApiResponse(201, populatedBlog, 'Blog post created successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog post
// @route   PUT /api/blogs/:id
// @access  Private
const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return next(new ApiError(404, 'Blog post not found'));
    }

    // Check authorization: Must be author or admin
    if (!blog.author.equals(req.user._id) && req.user.role !== 'ADMIN') {
      return next(new ApiError(403, 'Not authorized to update this blog post'));
    }

    const { title, content, excerpt, category, tags, isPublished } = req.body;

    if (title) {
      blog.title = title;
      blog.slug = slugify(title, { lower: true, strict: true });
    }
    if (content) blog.content = content;
    if (excerpt !== undefined) blog.excerpt = excerpt;
    if (category) blog.category = category;
    if (isPublished !== undefined) blog.isPublished = isPublished;

    if (tags) {
      blog.tags = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
    }

    if (req.file) {
      let imageUrl = `/uploads/${req.file.filename}`;
      let publicId = '';

      if (process.env.CLOUDINARY_CLOUD_NAME) {
        try {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'blog_covers'
          });
          imageUrl = result.secure_url;
          publicId = result.public_id;
        } catch (cloudErr) {
          console.error('Cloudinary upload error:', cloudErr.message);
        }
      }

      blog.coverImage = { url: imageUrl, public_id: publicId };
    }

    const updatedBlog = await blog.save();
    const populatedBlog = await Blog.findById(updatedBlog._id)
      .populate('author', 'name email avatar')
      .populate('category', 'name slug');

    res.status(200).json(new ApiResponse(200, populatedBlog, 'Blog post updated successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blogs/:id
// @access  Private
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return next(new ApiError(404, 'Blog post not found'));
    }

    if (!blog.author.equals(req.user._id) && req.user.role !== 'ADMIN') {
      return next(new ApiError(403, 'Not authorized to delete this blog post'));
    }

    await blog.deleteOne();
    res.status(200).json(new ApiResponse(200, {}, 'Blog post deleted successfully'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBlogs,
  getMyBlogs,
  getBlogByIdOrSlug,
  createBlog,
  updateBlog,
  deleteBlog
};
