import React from 'react';
import { FiCheckCircle, FiInfo } from 'react-icons/fi';


export default function TravelTips({ tips = [] }) {
  if (!tips || tips.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white dark:border-slate-800/50 dark:bg-slate-900/10 p-5 md:p-6 shadow-premium print:border-slate-300">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-500">
          <FiInfo className="w-5 h-5" />
        </div>
        <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
          Essential Travel Tips
        </h3>
      </div>

      {/* Tips list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, idx) => (
          <div 
            key={idx} 
            className="flex gap-3 p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-900/50"
          >
            <FiCheckCircle className="text-violet-500 shrink-0 mt-0.5 w-4 h-4" />
            <p className="text-xs md:text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
              {tip}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}
