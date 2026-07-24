import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, Eye, Calendar, User, MessageSquare, Trash2, ArrowLeft, Send } from 'lucide-react';
import { blogService } from '../services/blogService';
import { commentService } from '../services/commentService';
import { useAuth } from '../context/AuthContext';
import { BlogDetailsSkeleton } from '../components/Skeleton';
import Toast from '../components/Toast';

const BlogDetails = () => {
  const { idOrSlug } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogData = async () => {
      setLoading(true);
      try {
        const blogData = await blogService.getBlogByIdOrSlug(idOrSlug);
        setBlog(blogData);

        if (blogData?._id) {
          const commentsData = await commentService.getComments(blogData._id);
          setComments(commentsData || []);
        }
      } catch (err) {
        console.error('Failed to load blog:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, [idOrSlug]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !blog?._id) return;

    setSubmittingComment(true);
    try {
      const createdComment = await commentService.createComment(blog._id, newComment.trim());
      setComments((prev) => [createdComment, ...prev]);
      setNewComment('');
      setToastType('success');
      setToastMessage('Comment added!');
    } catch (err) {
      setToastType('error');
      setToastMessage(err.message || 'Failed to post comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      await commentService.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      setToastType('success');
      setToastMessage('Comment deleted!');
    } catch (err) {
      setToastType('error');
      setToastMessage(err.message || 'Failed to delete comment');
    }
  };

  if (loading) {
    return <BlogDetailsSkeleton />;
  }

  if (!blog) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100 mb-4">
          Article Not Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          The article you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const isAuthor = user && (user._id === blog.author?._id || user._id === blog.author);
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  const readingTime = Math.max(1, Math.ceil((blog.content?.length || 0) / 1000));

  return (
    <article className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </button>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1 text-xs font-bold rounded-full bg-light-primary/10 dark:bg-dark-primary/10 text-light-primary dark:text-dark-primary border border-light-primary/20 dark:border-dark-primary/20">
            {blog.category?.name || 'General'}
          </span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {readingTime} min read
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-slate-100 leading-tight">
          {blog.title}
        </h1>

        {/* Author Details Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/60 dark:border-slate-800/60">
          <div className="flex items-center gap-3">
            <img
              src={blog.author?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={blog.author?.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-light-primary/20 dark:border-dark-primary/20"
            />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{blog.author?.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formattedDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {blog.views} views
                </span>
              </p>
            </div>
          </div>

          {(isAuthor || isAdmin) && (
            <div className="flex items-center gap-2">
              <Link
                to={`/edit-blog/${blog._id}`}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Edit Article
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Cover Image */}
      {blog.coverImage?.url && (
        <div className="rounded-3xl overflow-hidden shadow-soft-lg border border-slate-100 dark:border-slate-800">
          <img
            src={blog.coverImage.url}
            alt={blog.title}
            className="w-full max-h-[460px] object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 text-base leading-relaxed whitespace-pre-line font-sans py-4">
        {blog.content}
      </div>

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tags:</span>
          {blog.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Author Bio Box */}
      <div className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 flex items-start gap-4 mt-8">
        <img
          src={blog.author?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
          alt={blog.author?.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700 shrink-0"
        />
        <div className="space-y-1">
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">Written by {blog.author?.name}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {blog.author?.bio || 'Author has not provided a bio yet.'}
          </p>
        </div>
      </div>

      {/* Comments Section */}
      <section className="pt-10 border-t border-slate-200/60 dark:border-slate-800/60 space-y-6">
        <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-light-primary dark:text-dark-primary" />
          Responses ({comments.length})
        </h3>

        {/* Comment Form */}
        {user ? (
          <form onSubmit={handleCommentSubmit} className="space-y-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              placeholder="What are your thoughts on this article?"
              className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary shadow-soft resize-none"
              id="comment-textarea"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submittingComment || !newComment.trim()}
                className="px-5 py-2.5 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm hover:opacity-95 transition-all flex items-center gap-2 text-sm disabled:opacity-50"
              >
                {submittingComment ? (
                  <div className="w-4 h-4 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Post Comment
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-center text-sm text-slate-600 dark:text-slate-300">
            Please{' '}
            <Link to="/login" className="font-semibold text-light-primary dark:text-dark-primary hover:underline">
              sign in
            </Link>{' '}
            to join the discussion and leave a comment.
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4 pt-4">
          {comments.map((comment) => {
            const canDelete =
              user && (user._id === comment.user?._id || user._id === comment.user || isAdmin);

            return (
              <div
                key={comment._id}
                className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-100 dark:border-slate-800 shadow-soft flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={comment.user?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                    alt={comment.user?.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {comment.user?.name || 'Anonymous User'}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>

                {canDelete && (
                  <button
                    onClick={() => handleDeleteComment(comment._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Delete Comment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
};

export default BlogDetails;
