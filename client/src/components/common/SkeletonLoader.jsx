import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-pulse no-print">
      {/* Header Skeleton */}
      <div className="p-6 md:p-8 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 space-y-4">
        <div className="h-4 w-28 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-8 w-2/3 md:w-1/2 bg-slate-300 dark:bg-slate-700 rounded" />
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
        
        {/* Quick Badges Skeleton */}
        <div className="flex flex-wrap gap-3 pt-2">
          <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
          <div className="h-6 w-28 bg-slate-200 dark:bg-slate-800 rounded-full" />
          <div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full" />
        </div>
      </div>

      {/* Summary Row Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-4 rounded-xl glass border border-slate-200/50 dark:border-slate-800/50 space-y-2">
            <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-6 w-12 bg-slate-300 dark:bg-slate-700 rounded" />
          </div>
        ))}
      </div>

      {/* Accordion Days Skeleton */}
      <div className="space-y-4">
        {[1, 2].map((dayIndex) => (
          <div 
            key={dayIndex} 
            className="rounded-xl glass border border-slate-200/50 dark:border-slate-800/50 overflow-hidden"
          >
            {/* Day Title bar */}
            <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-slate-300 dark:bg-slate-700" />
                <div className="h-5 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>
              <div className="h-5 w-5 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>

            {/* Activities Timeline */}
            <div className="p-6 space-y-6">
              {[1, 2].map((actIndex) => (
                <div key={actIndex} className="relative flex gap-6 pl-4 border-l-2 border-slate-100 dark:border-slate-800">
                  {/* Timeline point */}
                  <div className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-700" />
                  
                  {/* Activity content */}
                  <div className="flex-1 p-5 rounded-xl border border-slate-100 dark:border-slate-800/50 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="h-5 w-20 bg-slate-300 dark:bg-slate-700 rounded-full" />
                      <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
                    </div>
                    <div className="h-6 w-1/3 bg-slate-300 dark:bg-slate-700 rounded" />
                    <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                    <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
