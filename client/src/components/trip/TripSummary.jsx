import React from 'react';
import { FiCalendar, FiDollarSign, FiSun, FiMapPin, FiCompass, FiBriefcase, FiCheckSquare } from 'react-icons/fi';

export default function TripSummary({ trip, checkedItemsCount, totalPackingItems }) {
  if (!trip) return null;

  // Calculate total activities count
  const totalActivities = trip.days.reduce((acc, curr) => acc + (curr.activities ? curr.activities.length : 0), 0);

  // Packing Checklist Progress
  const packingPercentage = totalPackingItems > 0 
    ? Math.round((checkedItemsCount / totalPackingItems) * 100) 
    : 0;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 px-4">
      
      {/* Main Trip Header Details */}
      <div className="relative overflow-hidden rounded-3xl glass border border-slate-200/50 dark:border-slate-800/50 p-6 md:p-8 shadow-premium">
        
        {/* Soft Background Accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />

        <div className="space-y-4">
          
          {/* Destination Badge & Title */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
              <FiMapPin className="w-3.5 h-3.5" />
              <span>{trip.destination}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white leading-tight">
              {trip.tripName}
            </h2>
          </div>

          {/* Quick Badges Row */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-350">
              <FiCalendar className="w-3.5 h-3.5 text-violet-500" />
              <span>{trip.duration}</span>
            </div>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-350">
              <FiDollarSign className="w-3.5 h-3.5 text-emerald-500" />
              <span>{trip.estimatedBudget}</span>
            </div>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-350">
              <FiSun className="w-3.5 h-3.5 text-amber-500" />
              <span>Best Season: {trip.bestSeason}</span>
            </div>
          </div>

          {/* Trip Summary Paragraph */}
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {trip.tripSummary}
          </p>
        </div>
      </div>

      {/* Grid Statistics Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Stat 1: Total Days */}
        <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-premium flex flex-col justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <FiCalendar className="w-3.5 h-3.5" />
            <span>Duration</span>
          </span>
          <span className="text-2xl font-black text-slate-800 dark:text-white mt-2 block">
            {trip.days.length} {trip.days.length === 1 ? 'Day' : 'Days'}
          </span>
        </div>

        {/* Stat 2: Budget */}
        <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-premium flex flex-col justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <FiDollarSign className="w-3.5 h-3.5" />
            <span>Est. Budget</span>
          </span>
          <span className="text-2xl font-black text-slate-800 dark:text-white mt-2 block truncate">
            {trip.estimatedBudget || 'N/A'}
          </span>
        </div>

        {/* Stat 3: Total Activities */}
        <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-premium flex flex-col justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <FiCompass className="w-3.5 h-3.5" />
            <span>Activities</span>
          </span>
          <span className="text-2xl font-black text-slate-800 dark:text-white mt-2 block">
            {totalActivities}
          </span>
        </div>

        {/* Stat 4: Packing Checklist Progress */}
        <div className="p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800/50 shadow-premium flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1">
              <FiBriefcase className="w-3.5 h-3.5" />
              <span>Packed</span>
            </span>
            <span>{packingPercentage}%</span>
          </div>

          <div className="mt-3">
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-xl font-black text-slate-800 dark:text-white">
                {checkedItemsCount}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
                / {totalPackingItems}
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-violet-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${packingPercentage}%` }}
              />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
