import React from 'react';
import { FiCheckSquare, FiSquare, FiBriefcase } from 'react-icons/fi';

export default function PackingChecklist({ checklist = [], checkedItems = {}, onToggle }) {
  if (!checklist || checklist.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white dark:border-slate-800/50 dark:bg-slate-900/10 p-5 md:p-6 shadow-premium print:border-slate-300">
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500">
          <FiBriefcase className="w-5 h-5" />
        </div>
        <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
          Packing Checklist
        </h3>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {checklist.map((item, idx) => {
          const isChecked = !!checkedItems[item];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onToggle(item)}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                isChecked
                  ? 'bg-slate-50/50 border-slate-200 text-slate-400 line-through dark:bg-slate-950/20 dark:border-slate-850 dark:text-slate-500'
                  : 'bg-white border-slate-100 text-slate-700 hover:border-indigo-400 dark:bg-slate-900/10 dark:border-slate-900 dark:text-slate-350 dark:hover:border-indigo-500'
              }`}
            >
              {/* Checkbox Icon */}
              <span className="shrink-0">
                {isChecked ? (
                  <FiCheckSquare className="w-4.5 h-4.5 text-indigo-500" />
                ) : (
                  <FiSquare className="w-4.5 h-4.5 text-slate-300 dark:text-slate-700" />
                )}
              </span>
              
              <span className="text-xs md:text-sm font-medium leading-tight">
                {item}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
