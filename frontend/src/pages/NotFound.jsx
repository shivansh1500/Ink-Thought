import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md w-full bg-white dark:bg-slate-800/90 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-soft-lg space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-slate-700/50 text-light-primary dark:text-dark-primary flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold font-heading text-slate-900 dark:text-slate-100">
            404
          </h1>
          <h2 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-200">
            Page Not Found
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Oops! The page you are trying to reach doesn't exist or has moved.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-light-primary dark:bg-dark-primary text-white dark:text-slate-900 shadow-sm hover:opacity-90 transition-opacity text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
