import React from 'react';
import SkeletonLoader from '../common/SkeletonLoader';
import Spinner from '../common/Spinner';

export default function Loading() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 space-y-8 no-print">
      {/* Loading Status Indicator */}
      <div className="flex flex-col items-center justify-center space-y-3 py-6 bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100/50 dark:border-violet-900/30 rounded-2xl max-w-xl mx-auto shadow-sm">
        <div className="flex items-center gap-3">
          <Spinner className="w-6 h-6" color="text-violet-600 dark:text-violet-400" />
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            TripCraft AI is Planning...
          </h3>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 animate-pulse text-center px-4">
          Designing your perfect itinerary, optimizing routes, and tailoring local spots.
        </p>
      </div>

      {/* Actual shimmer card structures underneath */}
      <SkeletonLoader />
    </div>
  );
}
