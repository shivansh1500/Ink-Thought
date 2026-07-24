import React, { useState, useEffect } from 'react';
import { Search, Sparkles, SlidersHorizontal, BookOpen } from 'lucide-react';
import { blogService } from '../services/blogService';
import BlogCard from '../components/BlogCard';
import { BlogCardSkeleton } from '../components/Skeleton';
import Pagination from '../components/Pagination';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBlogs, setTotalBlogs] = useState(0);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const catData = await blogService.getCategories();
        setCategories(catData || []);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const data = await blogService.getBlogs({
          page,
          limit: 6,
          search: search.trim(),
          category: selectedCategory
        });

        setBlogs(data.blogs || []);
        setTotalPages(data.pagination?.pages || 1);
        setTotalBlogs(data.pagination?.total || 0);
      } catch (err) {
        console.error('Failed to fetch blogs:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchBlogs();
    }, 300);

    return () => clearTimeout(timer);
  }, [page, search, selectedCategory]);

  const handleCategorySelect = (catSlug) => {
    setSelectedCategory(catSlug === selectedCategory ? '' : catSlug);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 dark:opacity-20 pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-light-primary/30 to-amber-300 dark:from-dark-primary/30 dark:to-amber-500 blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-primary/10 dark:bg-dark-primary/10 text-light-primary dark:text-dark-primary font-semibold text-xs uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Discover & Publish Great Ideas
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Where thoughtful writing meets <span className="text-light-primary dark:text-dark-primary">modern code</span>.
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A curated space for developers, thinkers, and creators to publish articles, exchange ideas, and build community.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto pt-4">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search articles by keyword, title, or tags..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 shadow-soft focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary text-base transition-all"
                id="search-input"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 text-xs font-semibold px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          <button
            onClick={() => handleCategorySelect('')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
              selectedCategory === ''
                ? 'bg-light-primary text-white dark:bg-dark-primary dark:text-slate-900 shadow-sm'
                : 'bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            All Categories
          </button>

          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => handleCategorySelect(cat.slug)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat.slug
                  ? 'bg-light-primary text-white dark:bg-dark-primary dark:text-slate-900 shadow-sm'
                  : 'bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-light-primary dark:text-dark-primary" />
            Latest Articles
          </h2>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {totalBlogs} {totalBlogs === 1 ? 'article' : 'articles'} found
          </span>
        </div>

        {/* Blog Grid / Loading / Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <BlogCardSkeleton key={idx} />
            ))}
          </div>
        ) : blogs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(newPage) => setPage(newPage)}
            />
          </>
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-white dark:bg-slate-800/40 rounded-3xl border border-slate-200/60 dark:border-slate-800 max-w-md mx-auto my-8 p-8">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-slate-700/50 text-light-primary dark:text-dark-primary flex items-center justify-center mx-auto mb-4">
              <SlidersHorizontal className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mb-2">
              No articles found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              We couldn't find any articles matching your current search or category filter.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('');
              }}
              className="px-5 py-2.5 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm hover:opacity-90 transition-opacity"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
