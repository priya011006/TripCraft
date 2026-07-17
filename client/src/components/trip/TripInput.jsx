import React, { useState } from 'react';
import { FiCompass, FiSend } from 'react-icons/fi';
import Spinner from '../common/Spinner';

export default function TripInput({ onSubmit, isLoading }) {
  const [prompt, setPrompt] = useState('');

  const examples = [
    { text: "I want a 4-day Kerala trip.", label: "🌴 Kerala Escape" },
    { text: "3-day Manali adventure with budget under ₹15,000.", label: "🏔️ Manali Budget" },
    { text: "Solo backpacking in Himachal Pradesh.", label: "🥾 Himachal Solo" },
    { text: "Family vacation to Goa, beach focus, no nightlife.", label: "🏖️ Goa Family" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSubmit(prompt);
  };

  const handleExampleClick = (text) => {
    if (isLoading) return;
    setPrompt(text);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 md:py-12 no-print">
      <div className="relative overflow-hidden rounded-3xl glass shadow-premium border border-slate-200/50 dark:border-slate-800/50 p-6 md:p-8">
        
        {/* Floating background gradient */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-violet-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl" />

        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          <div className="space-y-2">
            <label 
              htmlFor="trip-description" 
              className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2"
            >
              <FiCompass className="text-violet-500 w-5 h-5 animate-spin-slow" />
              <span>Where is your next adventure?</span>
            </label>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Mention length, budget, interests (e.g. food, beaches, nature), and group size for a perfect result.
            </p>
          </div>

          {/* Text Area */}
          <div className="relative">
            <textarea
              id="trip-description"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="I want a 5-day family trip to Goa under ₹25,000. I love beaches and history, but want to avoid nightlife..."
              className="w-full h-36 p-4 rounded-2xl bg-white/50 border border-slate-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 dark:bg-slate-900/50 dark:border-slate-800 dark:focus:border-violet-400 dark:focus:ring-violet-400 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 resize-none transition-all outline-none text-sm md:text-base leading-relaxed"
              disabled={isLoading}
              required
            />
            
            {/* Generate Button inside textarea bottom-right */}
            <div className="absolute bottom-3 right-3">
              <button
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-750 hover:to-indigo-750 text-white font-medium shadow-md shadow-violet-500/20 hover:shadow-lg disabled:from-slate-200 disabled:to-slate-300 dark:disabled:from-slate-850 dark:disabled:to-slate-900 disabled:text-slate-400 dark:disabled:text-slate-650 disabled:shadow-none transition-all active:scale-95 focus:outline-none text-sm"
              >
                {isLoading ? (
                  <>
                    <Spinner className="w-4 h-4" />
                    <span>Planning...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Itinerary</span>
                    <FiSend className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prompt Examples */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Or start with an example:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {examples.map((example, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleExampleClick(example.text)}
                  className="p-3.5 text-left rounded-xl bg-white/30 border border-slate-200/60 dark:bg-slate-900/30 dark:border-slate-800/60 hover:border-violet-400 dark:hover:border-violet-500 hover:bg-violet-50/20 dark:hover:bg-violet-950/10 transition-all focus:outline-none group active:scale-[0.99]"
                  disabled={isLoading}
                >
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                    {example.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    "{example.text}"
                  </div>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
