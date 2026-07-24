import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Camera, Save, PenSquare, Trash2, Calendar, FileText, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { blogService } from '../services/blogService';
import Toast from '../components/Toast';

const Profile = () => {
  const { user, updateUserState } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
    }
  }, [user]);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const blogsData = await blogService.getMyBlogs();
        setMyBlogs(blogsData || []);
      } catch (err) {
        console.error('Error loading blogs:', err);
      } finally {
        setBlogsLoading(false);
      }
    };

    fetchMyBlogs();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const updatedData = await authService.updateProfile({ name, bio });
      updateUserState(updatedData);
      setToastType('success');
      setToastMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
      setToastType('error');
      setToastMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    setAvatarUploading(true);
    try {
      const avatarData = await authService.uploadAvatar(formData);
      updateUserState({ avatar: avatarData });
      setToastType('success');
      setToastMessage('Profile picture updated successfully!');
    } catch (err) {
      setToastType('error');
      setToastMessage(err.message || 'Failed to upload image');
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;

    try {
      await blogService.deleteBlog(blogId);
      setMyBlogs((prev) => prev.filter((b) => b._id !== blogId));
      setToastType('success');
      setToastMessage('Article deleted successfully!');
    } catch (err) {
      setToastType('error');
      setToastMessage(err.message || 'Failed to delete article');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      <Toast message={toastMessage} type={toastType} onClose={() => setToastMessage('')} />

      {/* Header Profile Banner */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-soft">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar Upload */}
          <div className="relative group">
            <img
              src={user?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={user?.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-light-primary/20 dark:border-dark-primary/20 shadow-md"
            />
            <label className="absolute inset-0 rounded-full bg-slate-900/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              {avatarUploading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Camera className="w-5 h-5 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Change</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="text-center sm:text-left space-y-2 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 dark:text-slate-100">
                {user?.name}
              </h1>
              <span className="self-center sm:self-auto px-3 py-1 text-xs font-bold uppercase rounded-full bg-light-primary/10 dark:bg-dark-primary/10 text-light-primary dark:text-dark-primary">
                {user?.role}
              </span>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>

            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl">
              {user?.bio || 'No bio written yet. Add a short bio to introduce yourself to readers!'}
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Edit Profile Form & Own Blogs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Col 1: Profile Settings Form */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft h-fit space-y-4">
          <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <User className="w-5 h-5 text-light-primary dark:text-dark-primary" />
            Edit Profile
          </h2>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                placeholder="Tell readers about your background, interests, or writing focus..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white dark:border-slate-900 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </form>
        </div>

        {/* Col 2 & 3: User Articles List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileText className="w-5 h-5 text-light-primary dark:text-dark-primary" />
              My Articles ({myBlogs.length})
            </h2>

            <Link
              to="/create-blog"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm hover:opacity-90 transition-opacity"
            >
              + Create New
            </Link>
          </div>

          {blogsLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-28 rounded-2xl skeleton-pulse" />
              ))}
            </div>
          ) : myBlogs.length > 0 ? (
            <div className="space-y-4">
              {myBlogs.map((blog) => (
                <div
                  key={blog._id}
                  className="bg-white dark:bg-slate-800/90 rounded-2xl p-4 sm:p-5 border border-slate-100 dark:border-slate-800 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={blog.coverImage?.url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'}
                      alt={blog.title}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="space-y-1">
                      <Link
                        to={`/blog/${blog.slug || blog._id}`}
                        className="font-bold font-heading text-slate-900 dark:text-slate-100 hover:text-light-primary dark:hover:text-dark-primary transition-colors line-clamp-1"
                      >
                        {blog.title}
                      </Link>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 font-medium">
                          {blog.category?.name || 'General'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <Link
                      to={`/edit-blog/${blog._id}`}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                      title="Edit Article"
                    >
                      <PenSquare className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDeleteBlog(blog._id)}
                      className="p-2 rounded-xl border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500 transition-colors"
                      title="Delete Article"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800/40 rounded-3xl border border-slate-100 dark:border-slate-800 p-8">
              <FileText className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold font-heading text-slate-800 dark:text-slate-200 mb-1">
                No articles published yet
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                Share your knowledge with the community today!
              </p>
              <Link
                to="/create-blog"
                className="px-4 py-2.5 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm text-sm"
              >
                Write Your First Article
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
