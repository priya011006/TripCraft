import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiClock, FiMapPin, FiDollarSign, FiAlignLeft, FiInfo } from 'react-icons/fi';


export default function EditModal({ activity, isOpen, onClose, onSave }) {
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('');
  const [description, setDescription] = useState('');
  const [cost, setCost] = useState('');
  const [tips, setTips] = useState('');

  // Load activity details when modal opens
  useEffect(() => {
    if (activity) {
      setTime(activity.time || '');
      setPlace(activity.place || '');
      setDescription(activity.description || '');
      setCost(activity.cost || '');
      setTips(activity.tips || '');
    }
  }, [activity, isOpen]);

  if (!isOpen || !activity) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!place.trim()) return;

    onSave({
      time,
      place,
      description,
      cost,
      tips
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm no-print">
      
      {/* Modal Container */}
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-850">
          <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
            Edit Activity Details
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Time & Cost (2-column) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <FiClock className="w-3.5 h-3.5" />
                <span>Time of Day</span>
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g. 9:00 AM"
                className="w-full p-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <FiDollarSign className="w-3.5 h-3.5" />
                <span>Cost / Price</span>
              </label>
              <input
                type="text"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                placeholder="e.g. Free / ₹500"
                className="w-full p-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500 transition-colors"
              />
            </div>
          </div>

          {/* Place */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <FiMapPin className="w-3.5 h-3.5" />
              <span>Location / Attraction</span>
            </label>
            <input
              type="text"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="e.g. Baga Beach"
              className="w-full p-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500 transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <FiAlignLeft className="w-3.5 h-3.5" />
              <span>Description / Notes</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What to do..."
              className="w-full h-24 p-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 resize-none outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Tips */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <FiInfo className="w-3.5 h-3.5" />
              <span>Travel Tip</span>
            </label>
            <input
              type="text"
              value={tips}
              onChange={(e) => setTips(e.target.value)}
              placeholder="e.g. Try to visit before sunset for best views"
              className="w-full p-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-850">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-350"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-750 text-white shadow-md shadow-violet-500/20 active:scale-95"
            >
              <FiCheck />
              <span>Save Changes</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
