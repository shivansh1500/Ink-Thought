import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, User as UserIcon } from 'lucide-react';

const BlogCard = ({ blog }) => {
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const readingTime = Math.max(1, Math.ceil((blog.content?.length || 0) / 1000));

  return (
    <article className="group bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1">
      {/* Cover Image Container */}
      <Link to={`/blog/${blog.slug || blog._id}`} className="relative block h-52 overflow-hidden">
        <img
          src={blog.coverImage?.url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-light-primary dark:text-dark-primary border border-slate-200/50 dark:border-slate-700/50 shadow-sm">
            {blog.category?.name || 'General'}
          </span>
        </div>
      </Link>

      {/* Content Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
            <span>{formattedDate}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {readingTime} min read
            </span>
          </div>

          <Link to={`/blog/${blog.slug || blog._id}`}>
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors line-clamp-2 mb-2">
              {blog.title}
            </h3>
          </Link>

          <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 leading-relaxed">
            {blog.excerpt || blog.content?.slice(0, 140) + '...'}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={blog.author?.avatar?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
              alt={blog.author?.name || 'Author'}
              className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {blog.author?.name || 'Anonymous'}
            </span>
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
            <Eye className="w-3.5 h-3.5" />
            <span>{blog.views || 0}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
