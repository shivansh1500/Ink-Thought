import React from 'react';

export const BlogCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-soft">
      <div className="h-48 w-full rounded-xl skeleton-pulse mb-4"></div>
      <div className="flex items-center gap-2 mb-3">
        <div className="h-5 w-20 rounded-full skeleton-pulse"></div>
        <div className="h-4 w-16 rounded skeleton-pulse"></div>
      </div>
      <div className="h-6 w-3/4 rounded skeleton-pulse mb-2"></div>
      <div className="h-4 w-full rounded skeleton-pulse mb-1"></div>
      <div className="h-4 w-2/3 rounded skeleton-pulse mb-4"></div>
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full skeleton-pulse"></div>
          <div className="h-4 w-24 rounded skeleton-pulse"></div>
        </div>
        <div className="h-4 w-12 rounded skeleton-pulse"></div>
      </div>
    </div>
  );
};

export const BlogDetailsSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="h-6 w-24 rounded-full skeleton-pulse"></div>
      <div className="h-10 w-4/5 rounded-lg skeleton-pulse"></div>
      <div className="flex items-center gap-4 py-4">
        <div className="w-12 h-12 rounded-full skeleton-pulse"></div>
        <div className="space-y-2">
          <div className="h-4 w-32 rounded skeleton-pulse"></div>
          <div className="h-3 w-24 rounded skeleton-pulse"></div>
        </div>
      </div>
      <div className="h-[380px] w-full rounded-2xl skeleton-pulse"></div>
      <div className="space-y-3 pt-4">
        <div className="h-4 w-full rounded skeleton-pulse"></div>
        <div className="h-4 w-full rounded skeleton-pulse"></div>
        <div className="h-4 w-3/4 rounded skeleton-pulse"></div>
        <div className="h-4 w-5/6 rounded skeleton-pulse"></div>
      </div>
    </div>
  );
};
