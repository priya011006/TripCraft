import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/trip/Hero';
import TripInput from '../components/trip/TripInput';
import TripSummary from '../components/trip/TripSummary';
import DayCard from '../components/trip/DayCard';
import EmptyState from '../components/trip/EmptyState';
import Loading from '../components/trip/Loading';
import ErrorCard from '../components/common/ErrorCard';
import ConfidenceBadge from '../components/trip/ConfidenceBadge';
import PackingChecklist from '../components/trip/PackingChecklist';
import TravelTips from '../components/trip/TravelTips';
import EditModal from '../components/trip/EditModal';
import DeleteDialog from '../components/trip/DeleteDialog';
import DeveloperPanel from '../components/trip/DeveloperPanel';
import { useTrip } from '../hooks/useTrip';
import { FiDownload, FiTrash2, FiFileText } from 'react-icons/fi';

export default function Home() {
  const {
    trip,
    loading,
    regeneratingDay,
    error,
    expandedDays,
    checkedPackingItems,
    latency,
    debugData,
    generateTrip,
    regenerateDay,
    toggleDayExpansion,
    editActivity,
    deleteActivity,
    addActivity,
    moveActivity,
    reorderActivities,
    reorderDays,
    togglePackingItem,
    resetTrip,
    setError
  } = useTrip();

  // Modals state
  const [editingActInfo, setEditingActInfo] = useState(null); // { dayNumber, activity }
  const [deletingActInfo, setDeletingActInfo] = useState(null); // { dayNumber, activityId }

  // Drag state for Days
  const [draggedDayIndex, setDraggedDayIndex] = useState(null);

  // Packing Checklist calculations
  const totalPackingItems = trip?.packingChecklist?.length || 0;
  const checkedItemsCount = Object.values(checkedPackingItems).filter(Boolean).length;

  const handlePlanNew = () => {
    if (window.confirm('Start a new trip? This will clear the current active itinerary.')) {
      resetTrip();
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  // Day Drag and Drop event handlers
  const handleDayDragStart = (e, index) => {
    setDraggedDayIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDayDragOver = (e, index) => {
    e.preventDefault();
  };

  const handleDayDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedDayIndex !== null && draggedDayIndex !== targetIndex) {
      reorderDays(draggedDayIndex, targetIndex);
    }
  };

  const handleDayDragEnd = () => {
    setDraggedDayIndex(null);
  };

  // Activity Edit Callbacks
  const triggerEdit = (dayNumber, activity) => {
    setEditingActInfo({ dayNumber, activity });
  };

  const saveEdit = (updatedData) => {
    if (editingActInfo) {
      editActivity(editingActInfo.dayNumber, editingActInfo.activity.id, updatedData);
    }
  };

  // Activity Delete Callbacks
  const triggerDelete = (dayNumber, activityId) => {
    setDeletingActInfo({ dayNumber, activityId });
  };

  const confirmDelete = () => {
    if (deletingActInfo) {
      deleteActivity(deletingActInfo.dayNumber, deletingActInfo.activityId);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      
      {/* Navigation Header */}
      <Navbar hasActiveTrip={!!trip} onPlanNew={handlePlanNew} />

      {/* Main Body */}
      <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-16">
        
        {/* If no trip generated yet, render landing view */}
        {!trip && !loading && (
          <div className="space-y-4">
            <Hero />
            <TripInput onSubmit={generateTrip} isLoading={loading} />
            
            {/* Show error card on home page if generation failed */}
            {error && error.type !== 'RegenError' && (
              <ErrorCard error={error} onRetry={() => generateTrip(localStorage.getItem('tripcraft_last_prompt') || 'Trip to Goa')} />
            )}
            
            <EmptyState />
          </div>
        )}

        {/* If backend is processing the request */}
        {loading && <Loading />}

        {/* Render Generated Itinerary */}
        {trip && !loading && (
          <div className="space-y-8 animate-in fade-in duration-500 print-container">
            
            {/* Itinerary Header Toolbar */}
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
              
              {/* Confidence Badge */}
              <ConfidenceBadge latency={latency} />

              {/* Action buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handlePlanNew}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-250 border border-slate-200 dark:border-slate-800 transition-all active:scale-95 shadow-sm"
                  aria-label="Start a new trip plan"
                >
                  <FiTrash2 className="text-rose-500 w-3.5 h-3.5" />
                  <span>Clear Trip</span>
                </button>
                <button
                  onClick={handleExportPDF}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-750 text-white shadow-md shadow-violet-500/20 transition-all active:scale-95"
                  aria-label="Save itinerary as PDF"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>
              </div>

            </div>

            {/* Print Only Header */}
            <div className="hidden print:block text-center border-b pb-4 mb-4">
              <h1 className="text-3xl font-black">{trip.tripName}</h1>
              <p className="text-sm text-slate-500 font-bold">{trip.destination} | {trip.duration}</p>
            </div>

            {/* Error notifications on active itinerary (e.g. day regen failures) */}
            {error && error.type === 'RegenError' && (
              <div className="max-w-4xl mx-auto no-print">
                <ErrorCard error={error} onRetry={null} />
              </div>
            )}

            {/* Dashboard Summary Statistics */}
            <TripSummary 
              trip={trip} 
              checkedItemsCount={checkedItemsCount}
              totalPackingItems={totalPackingItems}
            />

            {/* Accordion Days List */}
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="flex items-center justify-between no-print px-1">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Daily Itinerary (Drag to Reorder Days)
                </h3>
                <span className="text-[10px] text-slate-400 font-bold dark:text-slate-600">
                  ↕ DRAGGABLE DAYS
                </span>
              </div>

              {trip.days.map((day, idx) => (
                <DayCard
                  key={day.day}
                  day={day}
                  dayIndex={idx}
                  isExpanded={!!expandedDays[day.day]}
                  onToggle={toggleDayExpansion}
                  onRegenerate={regenerateDay}
                  isRegenerating={regeneratingDay === day.day}
                  onEditActivity={(act) => triggerEdit(day.day, act)}
                  onDeleteActivity={(actId) => triggerDelete(day.day, actId)}
                  onAddActivity={addActivity}
                  onMoveActivity={moveActivity}
                  onReorderActivities={reorderActivities}
                  onDayDragStart={handleDayDragStart}
                  onDayDragOver={handleDayDragOver}
                  onDayDrop={handleDayDrop}
                  onDayDragEnd={handleDayDragEnd}
                />
              ))}
            </div>

            {/* Packing Checklist & Tips */}
            <div className="max-w-4xl mx-auto grid grid-cols-1 gap-6">
              
              {/* Checklist */}
              <PackingChecklist 
                checklist={trip.packingChecklist}
                checkedItems={checkedPackingItems}
                onToggle={togglePackingItem}
              />

              {/* Travel Tips */}
              <TravelTips tips={trip.travelTips} />

            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Inline Edit Modal */}
      <EditModal
        isOpen={!!editingActInfo}
        activity={editingActInfo?.activity}
        onClose={() => setEditingActInfo(null)}
        onSave={saveEdit}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteDialog
        isOpen={!!deletingActInfo}
        onClose={() => setDeletingActInfo(null)}
        onConfirm={confirmDelete}
      />

      {/* Developer Debug Panel */}
      <DeveloperPanel debugData={debugData} latency={latency} />

    </div>
  );
}
