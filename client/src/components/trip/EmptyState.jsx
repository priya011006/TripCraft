import React from 'react';
import { FiCompass } from 'react-icons/fi';

export default function EmptyState() {
  return (
    <div className="w-full max-w-lg mx-auto py-12 px-4 text-center no-print">
      <div className="flex flex-col items-center justify-center p-8 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-950/10 shadow-sm">
        
        {/* Animated Compass Illustration */}
        <div className="p-5 bg-violet-50 dark:bg-violet-950/20 rounded-full mb-6 text-violet-500 shadow-inner">
          <FiCompass className="w-12 h-12 animate-spin-slow" />
        </div>

        <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 mb-2">
          No itinerary generated yet
        </h3>
        
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed mb-1 font-medium">
          Fill out the prompt above with your dream destination, budget, and trip length to start planning!
        </p>

        <div className="text-[10px] text-slate-400 dark:text-slate-600 mt-4 uppercase tracking-wider font-bold">
          ⚡ Try clicking one of the examples below the text box
        </div>

      </div>
    </div>
  );
}
