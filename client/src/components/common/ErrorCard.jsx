import React, { useState } from 'react';
import { FiWifiOff, FiAlertTriangle, FiClock, FiRefreshCw, FiChevronDown, FiChevronUp } from 'react-icons/fi';

export default function ErrorCard({ error, onRetry }) {
  const [showDetails, setShowDetails] = useState(false);

  if (!error) return null;

  // Determine Icon and Heading based on error status / type
  let icon = <FiAlertTriangle className="w-12 h-12 text-violet-500" />;
  let title = "Planning Session Interrupted";
  let explanation = "We encountered a hiccup while crafting your itinerary.";

  if (error.type === 'Offline') {
    icon = <FiWifiOff className="w-12 h-12 text-blue-500 animate-pulse" />;
    title = "You are Offline";
    explanation = "It looks like you are not connected to the internet. Please restore connection and try again.";
  } else if (error.status === 504 || error.type === 'Timeout') {
    icon = <FiClock className="w-12 h-12 text-amber-500 animate-pulse" />;
    title = "Planning Session Timed Out";
    explanation = "Google Gemini is taking longer than usual to design this route. Let's try once more.";
  } else if (error.status === 429) {
    icon = <FiAlertTriangle className="w-12 h-12 text-rose-500" />;
    title = "Rate Limit Exceeded";
    explanation = "The AI planner is currently busy. Please wait a moment before trying again.";
  } else if (error.status === 422 || error.type === 'Validation') {
    icon = <FiAlertTriangle className="w-12 h-12 text-violet-600" />;
    title = "Itinerary Structure Error";
    explanation = "The AI returned an invalid travel template. We couldn't safely parse the itinerary.";
  }

  const errorDetails = error.details
    ? typeof error.details === 'object'
      ? JSON.stringify(error.details, null, 2)
      : error.details
    : '';

  return (
    <div className="w-full max-w-xl mx-auto my-8 overflow-hidden rounded-2xl glass shadow-premium border border-slate-200/50 dark:border-slate-800/50">
      <div className="p-8 flex flex-col items-center text-center">
        {/* Animated Icon Wrapper */}
        <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full mb-5 shadow-inner">
          {icon}
        </div>

        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
          {title}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-6 leading-relaxed">
          {error.message || explanation}
        </p>

        {/* Retry Button */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl transition-all shadow-md shadow-violet-500/20 active:scale-95 focus:ring-2 focus:ring-violet-400 focus:outline-none"
          >
            <FiRefreshCw className="w-4 h-4" />
            <span>Retry Planning</span>
          </button>
        )}

        {/* Error Details Accordion */}
        {errorDetails && (
          <div className="w-full mt-6 text-left border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center justify-between w-full text-xs font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none transition-colors"
            >
              <span>TECHNICAL DETAILS</span>
              {showDetails ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {showDetails && (
              <pre className="mt-3 p-3 bg-slate-50 dark:bg-slate-900 rounded-lg text-[10px] font-mono text-slate-500 dark:text-slate-400 overflow-x-auto max-h-40 border border-slate-100 dark:border-slate-800/80 leading-normal">
                {`Status Code: ${error.status}\nError Type: ${error.type}\n\n${errorDetails}`}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
