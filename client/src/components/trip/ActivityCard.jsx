import React from 'react';
import {
  FiClock,
  FiMapPin,
  FiDollarSign,
  FiEdit3,
  FiTrash2,
  FiChevronUp,
  FiChevronDown,
  FiMenu,
  FiInfo
} from 'react-icons/fi';


export default function ActivityCard({
  activity,
  dayNumber,
  index,
  totalActivities,
  onEdit,
  onDelete,
  onMove,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd
}) {
  if (!activity) return null;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={(e) => onDrop(e, index)}
      onDragEnd={onDragEnd}
      className="group relative flex gap-4 md:gap-6 pl-4 md:pl-6 border-l-2 border-slate-200/60 dark:border-slate-800/80 transition-all duration-300 print:pl-4 print:border-slate-350"
    >
      
      {/* Timeline Bullet (styled dot) */}
      <div className="absolute -left-[7px] top-6 h-3.5 w-3.5 rounded-full bg-slate-200 border-2 border-slate-400 group-hover:bg-violet-500 group-hover:border-violet-500 transition-colors dark:bg-slate-800 dark:border-slate-700 print:bg-white print:border-slate-350" />

      {/* Activity Card Body */}
      <div className="flex-1 mb-6 p-5 rounded-2xl bg-white border border-slate-100 dark:bg-slate-900/30 dark:border-slate-900 shadow-premium hover:shadow-premium-hover transition-all duration-300 print:border-slate-300 print:shadow-none print:mb-4">
        
        {/* Header: Time Badge, Drag Handle & Action Buttons */}
        <div className="flex items-center justify-between gap-4 mb-3.5 no-print">
          
          {/* Time & Cost Badges */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-50 dark:bg-violet-950/30 text-xs font-bold text-violet-600 dark:text-violet-400">
              <FiClock className="w-3.5 h-3.5" />
              <span>{activity.time || 'Flexible'}</span>
            </span>
            {activity.cost && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <FiDollarSign className="w-3.5 h-3.5" />
                <span>{activity.cost}</span>
              </span>
            )}
          </div>

          {/* Drag & Action Controls */}
          <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
            
            {/* Move Up Button */}
            <button
              onClick={() => onMove(activity.id, 'up')}
              disabled={index === 0}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
              title="Move Up"
              aria-label="Move activity up"
            >
              <FiChevronUp className="w-4 h-4" />
            </button>

            {/* Move Down Button */}
            <button
              onClick={() => onMove(activity.id, 'down')}
              disabled={index === totalActivities - 1}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
              title="Move Down"
              aria-label="Move activity down"
            >
              <FiChevronDown className="w-4 h-4" />
            </button>

            {/* Edit Button */}
            <button
              onClick={() => onEdit(activity)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-violet-600 dark:hover:text-violet-400"
              title="Edit Activity"
              aria-label="Edit activity details"
            >
              <FiEdit3 className="w-4 h-4" />
            </button>

            {/* Delete Button */}
            <button
              onClick={() => onDelete(activity.id)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-rose-600 dark:hover:text-rose-450"
              title="Delete Activity"
              aria-label="Delete activity"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>

            {/* Drag Handle */}
            <div 
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-400 cursor-grab active:cursor-grabbing flex items-center justify-center"
              title="Drag to Reorder"
              aria-label="Drag activity to reorder"
            >
              <FiMenu className="w-4 h-4" />
            </div>

          </div>

        </div>

        {/* Print Header: Simple text badges */}
        <div className="hidden print:flex items-center gap-3 mb-2 font-bold text-xs text-slate-600">
          <span>🕒 {activity.time || 'Flexible'}</span>
          {activity.cost && <span>💰 {activity.cost}</span>}
        </div>

        {/* Place / Attraction Title */}
        <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-150 mb-1 flex items-start gap-1.5 leading-tight">
          <FiMapPin className="text-slate-400 mt-0.5 shrink-0 w-4 h-4" />
          <span>{activity.place || 'Sightseeing Attraction'}</span>
        </h4>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
          {activity.description || 'Enjoy exploring local architecture and scenery.'}
        </p>

        {/* Travel Tip block */}
        {activity.tips && (
          <div className="flex gap-2 p-3.5 rounded-xl bg-violet-50/40 dark:bg-violet-950/10 border border-violet-100/30 dark:border-violet-900/10 text-xs">
            <FiInfo className="text-violet-500 shrink-0 mt-0.5 w-4 h-4" />
            <div className="text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
              <span className="font-bold text-violet-700 dark:text-violet-400">Pro Tip: </span>
              {activity.tips}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
