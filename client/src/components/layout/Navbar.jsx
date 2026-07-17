import React from 'react';
import { FiSun, FiMoon, FiCompass, FiPlus } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar({ hasActiveTrip, onPlanNew }) {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/80 no-print transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <button 
          onClick={onPlanNew}
          className="flex items-center gap-2 group focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 group-hover:scale-105 transition-all duration-300">
            <FiCompass className="w-5.5 h-5.5 animate-spin-slow group-hover:rotate-45 transition-transform duration-500" />
          </div>
          <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-400 dark:to-blue-400">
            TripCraft <span className="font-light text-slate-400 dark:text-slate-500">AI</span>
          </span>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* New Trip Shortcut */}
          {hasActiveTrip && (
            <button
              onClick={onPlanNew}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:border-violet-500 dark:border-slate-800 dark:hover:border-violet-400 text-sm font-medium text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400 transition-all active:scale-95 shadow-sm"
              aria-label="Plan a new trip"
            >
              <FiPlus className="w-4 h-4" />
              <span className="hidden sm:inline">Plan New</span>
            </button>
          )}

          {/* Theme Toggler */}
          <button
            onClick={toggleDarkMode}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all active:scale-90 focus:outline-none"
            aria-label="Toggle theme mode"
          >
            {darkMode ? (
              <FiSun className="w-4.5 h-4.5 text-amber-400" />
            ) : (
              <FiMoon className="w-4.5 h-4.5 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
