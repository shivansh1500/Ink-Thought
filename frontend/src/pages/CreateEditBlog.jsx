import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PenSquare, Image as ImageIcon, Save, ArrowLeft, AlertCircle } from 'lucide-react';
import { blogService } from '../services/blogService';
import Toast from '../components/Toast';

const CreateEditBlog = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(isEditMode);
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const catData = await blogService.getCategories();
        setCategories(catData || []);
        if (catData?.length > 0 && !category) {
          setCategory(catData[0]._id);
        }
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (isEditMode) {
      const fetchBlogDetails = async () => {
        try {
          const blog = await blogService.getBlogByIdOrSlug(id);
          setTitle(blog.title || '');
          setContent(blog.content || '');
          setExcerpt(blog.excerpt || '');
          setCategory(blog.category?._id || blog.category || '');
          setTags(blog.tags ? blog.tags.join(', ') : '');
          setImagePreview(blog.coverImage?.url || '');
        } catch (err) {
          setError('Failed to fetch blog post details');
        } finally {
          setPageLoading(false);
        }
      };

      fetchBlogDetails();
    }
  }, [id, isEditMode]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !content || !category) {
      setError('Title, content, and category are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('excerpt', excerpt);
    formData.append('category', category);
    formData.append('tags', tags);

    if (coverImage) {
      formData.append('coverImage', coverImage);
    }

    setLoading(true);
    try {
      if (isEditMode) {
        await blogService.updateBlog(id, formData);
        setToastType('success');
        setToastMessage('Article updated successfully!');
      } else {
        const createdBlog = await blogService.createBlog(formData);
        setToastType('success');
        setToastMessage('Article published successfully!');
        setTimeout(() => {
          navigate(`/blog/${createdBlog.slug || createdBlog._id}`);
        }, 600);
        return;
      }
      setTimeout(() => {
        navigate('/profile');
      }, 600);
    } catch (err) {
      setError(err.message || 'Failed to save article');
      setToastType('error');
      setToastMessage(err.message || 'Error saving article');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-light-primary dark:border-dark-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />

      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Cancel & Back
      </button>

      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-soft space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="p-3 rounded-2xl bg-light-primary/10 dark:bg-dark-primary/10 text-light-primary dark:text-dark-primary">
            <PenSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100">
              {isEditMode ? 'Edit Article' : 'Write New Article'}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {isEditMode ? 'Update article details below' : 'Draft and publish your article to the platform'}
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center gap-3 text-rose-600 dark:text-rose-300 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Article Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Building Scalable Web Apps with React & Node"
              required
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-lg font-heading font-bold focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
              id="blog-title"
            />
          </div>

          {/* Category & Tags Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                id="blog-category"
              >
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="react, webdev, javascript"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
                id="blog-tags"
              />
            </div>
          </div>

          {/* Cover Image Upload & Preview */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Cover Image
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <label className="w-full sm:w-auto px-5 py-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:border-light-primary dark:hover:border-dark-primary cursor-pointer transition-colors flex items-center justify-center gap-2">
                <ImageIcon className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                Upload Cover Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {imagePreview && (
                <div className="relative w-full sm:w-48 h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <img src={imagePreview} alt="Cover Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Short Summary / Excerpt
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
              placeholder="Brief summary to display on article cards (optional)"
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary resize-none"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              Article Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              placeholder="Write your article content here..."
              required
              className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary resize-y"
              id="blog-content"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-md hover:opacity-95 transition-all flex items-center gap-2 text-sm disabled:opacity-50"
              id="blog-submit-btn"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {isEditMode ? 'Update Article' : 'Publish Article'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditBlog;
