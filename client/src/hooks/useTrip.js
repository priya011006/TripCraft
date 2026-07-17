import { useState, useEffect, useCallback } from 'react';
import { generateTripAPI, regenerateDayAPI } from '../services/api';
import { validateTripResponse } from '../utils/parseResponse';
import { DaySchema } from '../schemas/tripSchema';

export function useTrip() {
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(false);
  const [regeneratingDay, setRegeneratingDay] = useState(null); // stores day number currently regenerating
  const [error, setError] = useState(null);
  const [expandedDays, setExpandedDays] = useState({});
  const [checkedPackingItems, setCheckedPackingItems] = useState({});
  const [latency, setLatency] = useState(null);

  // Debug Panel Telemetry
  const [debugData, setDebugData] = useState({
    rawResponse: '',
    parsedJSON: null,
    validationStatus: 'Idle',
    errorReason: ''
  });

  // Restore state from LocalStorage on mount
  useEffect(() => {
    try {
      const savedTrip = localStorage.getItem('tripcraft_trip');
      const savedExpanded = localStorage.getItem('tripcraft_expanded');
      const savedChecked = localStorage.getItem('tripcraft_checked');
      const savedDebug = localStorage.getItem('tripcraft_debug');
      const savedLatency = localStorage.getItem('tripcraft_latency');

      if (savedTrip) setTrip(JSON.parse(savedTrip));
      if (savedExpanded) setExpandedDays(JSON.parse(savedExpanded));
      if (savedChecked) setCheckedPackingItems(JSON.parse(savedChecked));
      if (savedDebug) setDebugData(JSON.parse(savedDebug));
      if (savedLatency) setLatency(JSON.parse(savedLatency));
    } catch (e) {
      console.error('Failed to load cache from Local Storage', e);
    }
  }, []);

  // Save states to Local Storage when they change
  useEffect(() => {
    if (trip) {
      localStorage.setItem('tripcraft_trip', JSON.stringify(trip));
    } else {
      localStorage.removeItem('tripcraft_trip');
    }
  }, [trip]);

  useEffect(() => {
    localStorage.setItem('tripcraft_expanded', JSON.stringify(expandedDays));
  }, [expandedDays]);

  useEffect(() => {
    localStorage.setItem('tripcraft_checked', JSON.stringify(checkedPackingItems));
  }, [checkedPackingItems]);

  useEffect(() => {
    localStorage.setItem('tripcraft_debug', JSON.stringify(debugData));
  }, [debugData]);

  useEffect(() => {
    if (latency) {
      localStorage.setItem('tripcraft_latency', latency);
    } else {
      localStorage.removeItem('tripcraft_latency');
    }
  }, [latency]);

  /**
   * Helper to set clean debug telemetry
   */
  const logDebug = useCallback((raw, parsed, status, reason = '') => {
    setDebugData({
      rawResponse: raw,
      parsedJSON: parsed,
      validationStatus: status,
      errorReason: reason
    });
  }, []);

  /**
   * Generate a full travel itinerary
   */
  const generateTrip = async (prompt) => {
    setLoading(true);
    setError(null);
    setLatency(null);
    logDebug('', null, 'Pending...');

    try {
      const result = await generateTripAPI(prompt);
      
      const parsedData = result.parsedJSON;
      const rawText = result.rawResponse;
      setLatency(result.latency);

      // Validate on client
      try {
        const validatedTrip = validateTripResponse(parsedData);
        setTrip(validatedTrip);
        logDebug(rawText, parsedData, 'Valid Itinerary Schema');

        // Automatically expand the first day
        if (validatedTrip.days && validatedTrip.days.length > 0) {
          setExpandedDays({ [validatedTrip.days[0].day]: true });
        }
        // Reset packing checklist
        setCheckedPackingItems({});
      } catch (valError) {
        logDebug(rawText, parsedData, 'Zod Schema Validation Error', valError.details ? JSON.stringify(valError.details, null, 2) : valError.message);
        throw valError;
      }

    } catch (err) {
      console.error('Itinerary generation error:', err);
      let errorPayload = {
        message: 'An unexpected error occurred.',
        status: 500,
        type: 'Server'
      };

      if (!navigator.onLine) {
        errorPayload = {
          message: 'No internet connection. Please verify your network and retry.',
          status: 0,
          type: 'Offline'
        };
      } else if (err.response) {
        const serverData = err.response.data || {};
        errorPayload = {
          message: serverData.error || 'Server error occurred.',
          status: err.response.status,
          type: 'Server',
          details: serverData.details || ''
        };
        // Update debug details if we failed on the server
        logDebug(
          serverData.rawResponse || '',
          serverData.parsedJSON || null,
          'Server Error Response',
          `HTTP ${err.response.status}: ${serverData.error || err.message}\n${serverData.details || ''}`
        );
      } else if (err.name === 'ValidationError') {
        errorPayload = {
          message: 'AI returned a structurally invalid itinerary schema.',
          status: 422,
          type: 'Validation',
          details: err.details
        };
      } else if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        errorPayload = {
          message: 'The planning session timed out. Please try again with a simpler request.',
          status: 504,
          type: 'Timeout'
        };
        logDebug('', null, 'Timeout Error', err.message);
      } else {
        errorPayload.message = err.message || errorPayload.message;
        logDebug('', null, 'Unknown Error', err.message);
      }

      setError(errorPayload);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Regenerates a single day
   */
  const regenerateDay = async (dayNumber, userRequest) => {
    if (!trip) return;
    setRegeneratingDay(dayNumber);
    setError(null);
    logDebug(debugData.rawResponse, debugData.parsedJSON, 'Regenerating single day...');

    try {
      const result = await regenerateDayAPI(trip, dayNumber, userRequest);
      
      const parsedDay = result.parsedJSON;
      const rawText = result.rawResponse;

      // Validate single day object
      const dayValidation = DaySchema.safeParse(parsedDay);
      if (!dayValidation.success) {
        logDebug(rawText, parsedDay, 'Day Schema Validation Error', JSON.stringify(dayValidation.error.format(), null, 2));
        throw new Error('AI returned an invalid day format.');
      }

      // Replace the old day object with updated day object
      setTrip(prevTrip => {
        if (!prevTrip) return null;
        const updatedDays = prevTrip.days.map(d => d.day === dayNumber ? dayValidation.data : d);
        return {
          ...prevTrip,
          days: updatedDays
        };
      });

      // Keep expanded
      setExpandedDays(prev => ({ ...prev, [dayNumber]: true }));

      logDebug(rawText, parsedDay, `Day ${dayNumber} Regenerated Successfully`);
    } catch (err) {
      console.error(`Error regenerating day ${dayNumber}:`, err);
      let errMsg = 'Failed to regenerate day.';
      if (err.response && err.response.data) {
        errMsg = err.response.data.error || errMsg;
      }
      setError({
        message: `Regeneration failed: ${errMsg}`,
        status: err.response ? err.response.status : 500,
        type: 'RegenError'
      });
    } finally {
      setRegeneratingDay(null);
    }
  };

  /**
   * Toggle Accordion Days
   */
  const toggleDayExpansion = (dayNumber) => {
    setExpandedDays(prev => ({
      ...prev,
      [dayNumber]: !prev[dayNumber]
    }));
  };

  /**
   * Edit Activity
   */
  const editActivity = (dayNumber, activityId, updatedData) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const updatedDays = prevTrip.days.map(d => {
        if (d.day !== dayNumber) return d;
        return {
          ...d,
          activities: d.activities.map(act => act.id === activityId ? { ...act, ...updatedData } : act)
        };
      });
      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Delete Activity
   */
  const deleteActivity = (dayNumber, activityId) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const updatedDays = prevTrip.days.map(d => {
        if (d.day !== dayNumber) return d;
        return {
          ...d,
          activities: d.activities.filter(act => act.id !== activityId)
        };
      });
      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Add Activity
   */
  const addActivity = (dayNumber, newActivity) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const updatedDays = prevTrip.days.map(d => {
        if (d.day !== dayNumber) return d;
        return {
          ...d,
          activities: [...d.activities, { ...newActivity, id: `client_${Date.now()}` }]
        };
      });
      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Move activity up or down manually
   */
  const moveActivity = (dayNumber, activityId, direction) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const updatedDays = prevTrip.days.map(d => {
        if (d.day !== dayNumber) return d;
        const index = d.activities.findIndex(a => a.id === activityId);
        if (index === -1) return d;
        
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= d.activities.length) return d;

        const newActivities = [...d.activities];
        const temp = newActivities[index];
        newActivities[index] = newActivities[targetIndex];
        newActivities[targetIndex] = temp;

        return { ...d, activities: newActivities };
      });
      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Reorder activities directly (used by Drag and Drop)
   */
  const reorderActivities = (dayNumber, sourceIndex, targetIndex) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const updatedDays = prevTrip.days.map(d => {
        if (d.day !== dayNumber) return d;
        
        const newActivities = [...d.activities];
        const [moved] = newActivities.splice(sourceIndex, 1);
        newActivities.splice(targetIndex, 0, moved);
        
        return { ...d, activities: newActivities };
      });
      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Reorder days directly (used by Day Drag and Drop)
   */
  const reorderDays = (sourceIndex, targetIndex) => {
    if (!trip) return;
    setTrip(prevTrip => {
      const newDays = [...prevTrip.days];
      const [moved] = newDays.splice(sourceIndex, 1);
      newDays.splice(targetIndex, 0, moved);
      
      // Re-index day numbers after move
      const updatedDays = newDays.map((d, index) => ({
        ...d,
        day: index + 1
      }));

      // Update expanded days mapping accordingly
      const newExpanded = {};
      updatedDays.forEach(d => {
        newExpanded[d.day] = true; // Auto expand after reordering for UX
      });
      setExpandedDays(newExpanded);

      return { ...prevTrip, days: updatedDays };
    });
  };

  /**
   * Toggle Packing Item checked status
   */
  const togglePackingItem = (itemName) => {
    setCheckedPackingItems(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }));
  };

  /**
   * Reset active itinerary
   */
  const resetTrip = () => {
    setTrip(null);
    setError(null);
    setLatency(null);
    setExpandedDays({});
    setCheckedPackingItems({});
    logDebug('', null, 'Idle');
  };

  return {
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
  };
}
