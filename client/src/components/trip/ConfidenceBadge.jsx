import React from 'react';
import { FiCpu, FiCheckCircle, FiStar } from 'react-icons/fi';

export default function ConfidenceBadge({ latency = '2.10', confidence = 'High' }) {
  return (
    <div className="flex items-center flex-wrap gap-2.5 px-3 py-1.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/50 dark:border-slate-800/60 w-fit no-print shadow-sm">
      {/* Icon Badge */}
      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        <FiCheckCircle className="w-3.5 h-3.5" />
        <span>AI Generated</span>
      </div>

      {/* Divider */}
      <span className="text-slate-300 dark:text-slate-700">|</span>

      {/* Stars */}
      <div className="flex items-center text-amber-500 text-xs">
        <FiStar className="fill-amber-500 w-3 h-3" />
        <FiStar className="fill-amber-500 w-3 h-3" />
        <FiStar className="fill-amber-500 w-3 h-3" />
        <FiStar className="fill-amber-500 w-3 h-3" />
        <FiStar className="fill-amber-500 w-3 h-3" />
        <span className="ml-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          (Confidence: {confidence})
        </span>
      </div>

      {/* Divider */}
      <span className="text-slate-300 dark:text-slate-700">|</span>

      {/* Latency */}
      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <FiCpu className="w-3 h-3 text-violet-500" />
        <span>{latency}s</span>
      </div>
    </div>
  );
}
