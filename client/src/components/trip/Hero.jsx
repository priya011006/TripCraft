import React from 'react';
import { FiMapPin, FiCompass, FiSend } from 'react-icons/fi';

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-16 pb-8 md:pt-24 md:pb-12 text-center no-print">
      
      {/* Floating Graphic Props */}
      <div className="absolute top-10 left-10 md:left-24 animate-bounce float-slow hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-md text-violet-500">
        <FiMapPin className="w-6 h-6" />
      </div>
      
      <div className="absolute bottom-10 right-10 md:right-24 animate-bounce float-medium hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-md text-blue-500">
        <FiCompass className="w-7 h-7" />
      </div>

      {/* Main Copy */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 space-y-6">
        
        {/* Little Tagline */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-xs font-bold text-violet-600 dark:text-violet-400 tracking-wider uppercase">
          ✈️ Next-Gen AI Travel Planner
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
          Plan Your Perfect Journey <br />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-400 dark:to-blue-400">
            Powered by Gemini AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
          Describe your dream trip in plain English. Get a customized, highly structured travel itinerary in seconds. No generic advice, pure travel magic.
        </p>

      </div>
    </div>
  );
}
