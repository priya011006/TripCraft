import React, { useState } from 'react';
import { FiSliders, FiX, FiCheckCircle, FiAlertOctagon, FiTerminal, FiDatabase } from 'react-icons/fi';

export default function DeveloperPanel({ debugData, latency }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('summary'); // summary, raw, json

  if (!debugData) return null;

  const { rawResponse, parsedJSON, validationStatus, errorReason } = debugData;

  // Determine validation status indicator styling
  let statusBadge = (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold dark:bg-slate-800 dark:text-slate-350">
      <FiTerminal className="w-3.5 h-3.5" />
      <span>{validationStatus || 'Idle'}</span>
    </span>
  );

  if (validationStatus === 'Valid Itinerary Schema') {
    statusBadge = (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold dark:bg-emerald-950/20 dark:text-emerald-400">
        <FiCheckCircle className="w-3.5 h-3.5" />
        <span>Valid Schema</span>
      </span>
    );
  } else if (validationStatus?.includes('Error') || validationStatus?.includes('Failed')) {
    statusBadge = (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold dark:bg-rose-950/20 dark:text-rose-450">
        <FiAlertOctagon className="w-3.5 h-3.5" />
        <span>Failed Validation</span>
      </span>
    );
  } else if (validationStatus === 'Pending...') {
    statusBadge = (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold dark:bg-blue-950/20 dark:text-blue-400 animate-pulse">
        <FiDatabase className="w-3.5 h-3.5" />
        <span>Pending API...</span>
      </span>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print">
      
      {/* Floating Toggle Icon */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-violet-650 dark:hover:bg-violet-750 text-white shadow-lg transition-transform active:scale-95 focus:outline-none hover:rotate-12 duration-200"
          title="Open Developer Debug Console"
          aria-label="Toggle developer panel"
        >
          <FiSliders className="w-5 h-5" />
        </button>
      )}

      {/* Expanded Console Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[480px] h-[520px] rounded-3xl bg-slate-900 border border-slate-850 shadow-2xl text-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200">
          
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-850 bg-slate-950/50">
            <div className="flex items-center gap-2">
              <FiSliders className="text-violet-400 w-4 h-4" />
              <span className="text-xs font-bold tracking-wider uppercase">
                TripCraft Developer Panel
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-500 hover:text-white hover:bg-slate-850 transition-colors"
              aria-label="Close developer panel"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center justify-between px-5 py-2.5 bg-slate-950/20 border-b border-slate-850 text-xs font-medium text-slate-400">
            <div>
              Latency: <span className="text-violet-400 font-bold">{latency ? `${latency}s` : 'N/A'}</span>
            </div>
            <div>{statusBadge}</div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-slate-850 text-xs bg-slate-950/30">
            <button
              onClick={() => setActiveTab('summary')}
              className={`flex-1 py-3 text-center border-b-2 font-bold transition-all ${
                activeTab === 'summary' 
                  ? 'border-violet-500 text-white bg-slate-850/40' 
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Validation Status
            </button>
            <button
              onClick={() => setActiveTab('json')}
              className={`flex-1 py-3 text-center border-b-2 font-bold transition-all ${
                activeTab === 'json' 
                  ? 'border-violet-500 text-white bg-slate-850/40' 
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Parsed JSON
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`flex-1 py-3 text-center border-b-2 font-bold transition-all ${
                activeTab === 'raw' 
                  ? 'border-violet-500 text-white bg-slate-850/40' 
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Raw Gemini Text
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="flex-1 overflow-y-auto p-5 font-mono text-[10px] leading-relaxed bg-slate-950/10">
            
            {activeTab === 'summary' && (
              <div className="space-y-4">
                <div>
                  <div className="text-slate-500 font-bold uppercase tracking-wider mb-1.5 text-[9px]">
                    Validation Check
                  </div>
                  <div className={`p-4 rounded-xl border ${
                    validationStatus === 'Valid Itinerary Schema'
                      ? 'bg-emerald-950/10 border-emerald-900/30 text-emerald-350'
                      : validationStatus?.includes('Error') || validationStatus?.includes('Failed')
                      ? 'bg-rose-950/10 border-rose-900/30 text-rose-350'
                      : 'bg-slate-850/40 border-slate-800 text-slate-350'
                  }`}>
                    <div className="font-bold text-xs mb-1">
                      Status: {validationStatus || 'Idle'}
                    </div>
                    <div>
                      {validationStatus === 'Valid Itinerary Schema' 
                        ? 'JSON conforms 100% to our Zod validation schema.' 
                        : validationStatus === 'Pending...' 
                        ? 'Sending prompt context to Gemini model API...' 
                        : 'Validation check is idle. Plan a trip to run telemetry.'}
                    </div>
                  </div>
                </div>

                {errorReason && (
                  <div>
                    <div className="text-rose-450 font-bold uppercase tracking-wider mb-1.5 text-[9px]">
                      Validation Mismatch / Stack Trace
                    </div>
                    <pre className="p-4 rounded-xl bg-rose-950/15 border border-rose-900/20 text-rose-400 overflow-x-auto whitespace-pre-wrap max-h-56">
                      {errorReason}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'json' && (
              <div className="h-full">
                {parsedJSON ? (
                  <pre className="p-4 rounded-xl bg-slate-950/60 border border-slate-850 text-slate-300 overflow-x-auto h-full overflow-y-auto whitespace-pre">
                    {JSON.stringify(parsedJSON, null, 2)}
                  </pre>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-500 italic">
                    No parsed itinerary JSON available.
                  </div>
                )}
              </div>
            )}

            {activeTab === 'raw' && (
              <div className="h-full">
                {rawResponse ? (
                  <pre className="p-4 rounded-xl bg-slate-950/60 border border-slate-850 text-slate-350 overflow-x-auto h-full overflow-y-auto whitespace-pre-wrap">
                    {rawResponse}
                  </pre>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-500 italic">
                    No raw text response from Gemini API yet.
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
