import express from 'express';
import crypto from 'crypto';
import { generateItinerary, regenerateDayItinerary } from '../services/gemini.js';
import { TripSchema, DaySchema } from '../schemas/tripSchema.js';

const router = express.Router();

/**
 * Helper to inject unique IDs into activities if they do not have them.
 */
function injectActivityIds(days) {
  return days.map(day => ({
    ...day,
    activities: (day.activities || []).map(activity => ({
      ...activity,
      id: activity.id || crypto.randomUUID()
    }))
  }));
}

// POST /api/generate
router.post('/generate', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Prompt is required and must be a valid string.' });
  }

  const startTime = Date.now();

  try {
    const rawResponse = await generateItinerary(prompt);
    
    let parsedData;
    try {
      parsedData = JSON.parse(rawResponse.trim());
    } catch (parseError) {
      return res.status(502).json({
        error: 'Failed to parse AI response as JSON.',
        rawResponse,
        details: parseError.message
      });
    }

    // Assign IDs to activities before validation
    if (parsedData && Array.isArray(parsedData.days)) {
      parsedData.days = injectActivityIds(parsedData.days);
    }

    // Validate with Zod
    const validationResult = TripSchema.safeParse(parsedData);
    if (!validationResult.success) {
      return res.status(422).json({
        error: 'AI returned an invalid itinerary format.',
        rawResponse,
        parsedJSON: parsedData,
        details: validationResult.error.format()
      });
    }

    const durationMs = Date.now() - startTime;
    res.json({
      data: validationResult.data,
      latency: (durationMs / 1000).toFixed(2),
      rawResponse,
      parsedJSON: parsedData,
      status: 'success'
    });

  }  catch (error) {
    console.error("========== GEMINI ERROR ==========");
    console.error(error);
    console.error("Message:", error.message);
    console.error("Stack:", error.stack);
    console.error("==================================");
    
    let statusCode = 500;
    let message = error.message || 'An internal server error occurred.';
    
    if (error.message.includes('429') || error.message.toLowerCase().includes('rate limit')) {
      statusCode = 429;
      message = 'Gemini API rate limit exceeded. Please wait a moment and try again.';
    } else if (error.message.toLowerCase().includes('timeout') || error.message.includes('timed out')) {
      statusCode = 504;
      message = 'Request to Gemini API timed out. Please try a simpler description or try again.';
    }

    res.status(statusCode).json({ error: message, details: error.stack });
  }
});

// POST /api/regenerate-day
router.post('/regenerate-day', async (req, res) => {
  const { currentItinerary, dayNumber, userRequest } = req.body;

  if (!currentItinerary || dayNumber === undefined || !userRequest) {
    return res.status(400).json({ error: 'currentItinerary, dayNumber, and userRequest are required.' });
  }

  const startTime = Date.now();

  try {
    const rawResponse = await regenerateDayItinerary(currentItinerary, Number(dayNumber), userRequest);
    
    let parsedData;
    try {
      parsedData = JSON.parse(rawResponse.trim());
    } catch (parseError) {
      return res.status(502).json({
        error: 'Failed to parse AI response as JSON.',
        rawResponse,
        details: parseError.message
      });
    }

    // Assign IDs to activities
    if (parsedData && Array.isArray(parsedData.activities)) {
      parsedData.activities = parsedData.activities.map(activity => ({
        ...activity,
        id: activity.id || crypto.randomUUID()
      }));
    }

    // Validate DaySchema
    const validationResult = DaySchema.safeParse(parsedData);
    if (!validationResult.success) {
      return res.status(422).json({
        error: 'AI returned an invalid day format.',
        rawResponse,
        parsedJSON: parsedData,
        details: validationResult.error.format()
      });
    }

    const durationMs = Date.now() - startTime;
    res.json({
      data: validationResult.data,
      latency: (durationMs / 1000).toFixed(2),
      rawResponse,
      parsedJSON: parsedData,
      status: 'success'
    });

  } catch (error) {
    console.error('Error regenerating day:', error);
    
    let statusCode = 500;
    let message = error.message || 'An internal server error occurred.';
    
    if (error.message.includes('429') || error.message.toLowerCase().includes('rate limit')) {
      statusCode = 429;
      message = 'Gemini API rate limit exceeded. Please wait a moment and try again.';
    } else if (error.message.toLowerCase().includes('timeout') || error.message.includes('timed out')) {
      statusCode = 504;
      message = 'Request to Gemini API timed out. Please try again.';
    }

    res.status(statusCode).json({ error: message, details: error.stack });
  }
});

export default router;
