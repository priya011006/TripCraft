import React from 'react';
import { FiHeart } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-950 no-print transition-all py-8 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Side */}
        <div className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {currentYear} TripCraft AI. All rights reserved.
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-1 text-sm text-slate-400 dark:text-slate-500">
          <span>Crafted with</span>
          <FiHeart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
          <span>for the perfect journey.</span>
        </div>

      </div>
    </footer>
  );
}
