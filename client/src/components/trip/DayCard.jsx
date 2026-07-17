import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiCompass, FiPlus, FiRefreshCw, FiMenu, FiTrash2 } from 'react-icons/fi';
import ActivityCard from './ActivityCard';

export default function DayCard({
  day,
  isExpanded,
  onToggle,
  onRegenerate,
  isRegenerating,
  onEditActivity,
  onDeleteActivity,
  onAddActivity,
  onMoveActivity,
  onReorderActivities,
  dayIndex,
  onDayDragStart,
  onDayDragOver,
  onDayDrop,
  onDayDragEnd
}) {
  const [regenInput, setRegenInput] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // New activity form state
  const [newTime, setNewTime] = useState('');
  const [newPlace, setNewPlace] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCost, setNewCost] = useState('');
  const [newTips, setNewTips] = useState('');

  // Drag state for Activities
  const [draggedActIndex, setDraggedActIndex] = useState(null);

  const handleRegenSubmit = (e) => {
    e.preventDefault();
    if (!regenInput.trim() || isRegenerating) return;
    onRegenerate(day.day, regenInput);
    setRegenInput('');
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newPlace.trim()) return;

    onAddActivity(day.day, {
      time: newTime,
      place: newPlace,
      description: newDesc,
      cost: newCost,
      tips: newTips
    });

    // Reset Form
    setNewTime('');
    setNewPlace('');
    setNewDesc('');
    setNewCost('');
    setNewTips('');
    setShowAddForm(false);
  };

  // Activity Drag & Drop Handlers
  const handleActDragStart = (e, index) => {
    setDraggedActIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // store metadata
    e.dataTransfer.setData('text/plain', JSON.stringify({ dayNumber: day.day, sourceIndex: index }));
  };

  const handleActDragOver = (e, index) => {
    e.preventDefault();
  };

  const handleActDrop = (e, targetIndex) => {
    e.preventDefault();
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (data.dayNumber === day.day && draggedActIndex !== null && draggedActIndex !== targetIndex) {
        onReorderActivities(day.day, draggedActIndex, targetIndex);
      }
    } catch (err) {
      console.error('Failed to swap activities', err);
    }
  };

  const handleActDragEnd = () => {
    setDraggedActIndex(null);
  };

  const totalActivities = day.activities ? day.activities.length : 0;

  return (
    <div
      draggable
      onDragStart={(e) => onDayDragStart(e, dayIndex)}
      onDragOver={(e) => onDayDragOver(e, dayIndex)}
      onDrop={(e) => onDayDrop(e, dayIndex)}
      onDragEnd={onDayDragEnd}
      className={`rounded-2xl border transition-all duration-300 ${
        isExpanded 
          ? 'bg-white border-slate-200 shadow-premium dark:bg-slate-900/10 dark:border-slate-800' 
          : 'bg-white/40 border-slate-200/50 hover:border-slate-350 dark:bg-slate-950/20 dark:border-slate-900 dark:hover:border-slate-800'
      } print:border-slate-300 print:shadow-none print:bg-white print:mb-4`}
    >
      
      {/* Day Accordion Header */}
      <div className="flex items-center justify-between p-4 md:p-5">
        
        {/* Left Side: Drag Handle & Title */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          
          {/* Day Drag Handle */}
          <div 
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-grab active:cursor-grabbing flex items-center justify-center no-print shrink-0"
            title="Drag to Reorder Days"
            aria-label="Drag day to reorder"
          >
            <FiMenu className="w-4 h-4" />
          </div>

          {/* Title Area */}
          <button
            onClick={() => onToggle(day.day)}
            className="flex items-center gap-3 text-left flex-1 focus:outline-none min-w-0"
            aria-expanded={isExpanded}
            aria-label={`Toggle Day ${day.day} schedule: ${day.title}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950/30 text-sm font-black text-violet-600 dark:text-violet-400">
              D{day.day}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm md:text-base font-extrabold text-slate-800 dark:text-slate-100 truncate">
                {day.title || 'Exploring Attractions'}
              </h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                {totalActivities} {totalActivities === 1 ? 'activity' : 'activities'} scheduled
              </p>
            </div>
          </button>

        </div>

        {/* Right Side: Toggle button */}
        <button
          onClick={() => onToggle(day.day)}
          className="p-2 rounded-xl text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-850 dark:text-slate-550 transition-colors focus:outline-none shrink-0 no-print"
          aria-label={isExpanded ? "Collapse day" : "Expand day"}
        >
          {isExpanded ? <FiChevronUp className="w-5 h-5" /> : <FiChevronDown className="w-5 h-5" />}
        </button>

      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="border-t border-slate-100 dark:border-slate-800/80 p-5 md:p-6 space-y-6">
          
          {/* Activities list */}
          {totalActivities > 0 ? (
            <div className="relative">
              {day.activities.map((act, index) => (
                <ActivityCard
                  key={act.id || index}
                  activity={act}
                  dayNumber={day.day}
                  index={index}
                  totalActivities={totalActivities}
                  onEdit={onEditActivity}
                  onDelete={onDeleteActivity}
                  onMove={onMoveActivity}
                  onDragStart={handleActDragStart}
                  onDragOver={handleActDragOver}
                  onDrop={handleActDrop}
                  onDragEnd={handleActDragEnd}
                />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-slate-400 dark:text-slate-500 font-medium italic border-2 border-dashed border-slate-200 dark:border-slate-850 rounded-2xl">
              No activities planned for this day yet.
            </div>
          )}

          {/* Form to Add Activity manually */}
          <div className="no-print pt-2">
            {!showAddForm ? (
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-dashed border-slate-300 hover:border-violet-500 dark:border-slate-800 dark:hover:border-violet-400 text-xs font-bold text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 transition-colors w-full justify-center"
              >
                <FiPlus className="w-4 h-4" />
                <span>Add Activity</span>
              </button>
            ) : (
              <form onSubmit={handleAddSubmit} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 space-y-3.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                  Add New Activity
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="Time (e.g. 9:00 AM)"
                    className="p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500"
                  />
                  <input
                    type="text"
                    value={newCost}
                    onChange={(e) => setNewCost(e.target.value)}
                    placeholder="Cost (e.g. Free / ₹200)"
                    className="p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500"
                  />
                </div>
                <input
                  type="text"
                  value={newPlace}
                  onChange={(e) => setNewPlace(e.target.value)}
                  placeholder="Place Name (Required)"
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500"
                  required
                />
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Activity Description..."
                  className="w-full h-16 p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 resize-none outline-none focus:border-violet-500"
                />
                <input
                  type="text"
                  value={newTips}
                  onChange={(e) => setNewTips(e.target.value)}
                  placeholder="Pro Tip (Optional)"
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500"
                />
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 hover:bg-slate-350 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-violet-650 hover:bg-violet-750 text-white"
                  >
                    Add
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Regenerate Day console */}
          <div className="no-print border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-2">
            <form onSubmit={handleRegenSubmit} className="flex gap-2">
              <input
                type="text"
                value={regenInput}
                onChange={(e) => setRegenInput(e.target.value)}
                placeholder="Modify this day? e.g. Make it more adventurous"
                className="flex-1 p-2.5 text-xs md:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                disabled={isRegenerating}
              />
              <button
                type="submit"
                disabled={isRegenerating || !regenInput.trim()}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/20 dark:hover:bg-violet-900/20 text-xs font-bold text-violet-600 dark:text-violet-400 transition-colors disabled:opacity-40 disabled:pointer-events-none shrink-0"
              >
                {isRegenerating ? (
                  <>
                    <FiRefreshCw className="animate-spin w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Regenerating...</span>
                  </>
                ) : (
                  <>
                    <FiRefreshCw className="w-3.5 h-3.5" />
                    <span>Regenerate Day</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
}
