import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("Gemini key exists:", !!apiKey);

/**
 * Helper to wrap a promise with a timeout.
 */
function withTimeout(promise, ms, errorMessage = 'Request timed out') {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(errorMessage)), ms))
  ]);
}

/**
 * Generates a full travel itinerary from a user description.
 */
export async function generateItinerary(userPrompt) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined in the backend environment variables.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-3.5-flash',
    systemInstruction: `You are an expert travel planning API. 
Rules:
1. Return ONLY valid JSON.
2. No markdown wrapper (do NOT include \`\`\`json or \`\`\`).
3. No explanation, notes, or introductions.
4. If information is unavailable, use an empty string "" or empty array [].
5. Never omit required fields from the schema.
6. Never include additional properties.
7. Ensure all arrays exist even if empty.

Expected JSON Schema:
{
  "tripName": "A descriptive title of the trip",
  "destination": "Name of the main destination",
  "duration": "Length of trip, e.g. 5 days",
  "estimatedBudget": "Estimated total budget, e.g. ₹20,000",
  "bestSeason": "Best season to visit",
  "tripSummary": "A paragraph summarizing the highlight of the trip",
  "days": [
    {
      "day": 1,
      "title": "Theme or summary of the day",
      "activities": [
        {
          "time": "Time of activity, e.g. 9:00 AM",
          "place": "Name of the place/attraction",
          "description": "Short description of what to do",
          "cost": "Estimated cost, e.g. Free or ₹500",
          "tips": "Quick tip for visitors"
        }
      ]
    }
  ],
  "packingChecklist": [
    "Item 1",
    "Item 2"
  ],
  "travelTips": [
    "General travel tip 1",
    "General travel tip 2"
  ]
}`
  });

  const apiCall = model.generateContent({
    contents: [{ role: 'user', parts: [{ text: `Plan a trip based on this request: "${userPrompt}"` }] }],
    generationConfig: {
      responseMimeType: "application/json"
    }
  });

  // Set timeout to 25 seconds
  console.log("Calling Gemini...");

const response = await withTimeout(
  apiCall,
  25000,
  'Gemini API call timed out after 25 seconds'
);

console.log("Gemini responded.");

const text = await response.response.text();
return text;
}
/**
 * Regenerates a single day of an existing itinerary.
 */
export async function regenerateDayItinerary(currentItinerary, dayNumber, userRequest) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined in the backend environment variables.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-3.5-flash',
    systemInstruction: `You are an expert travel planning API. 
Your task is to regenerate ONLY a single day of an existing itinerary based on the user's request.
Rules:
1. Return ONLY valid JSON matching the Day schema.
2. No markdown wrapper (do NOT include \`\`\`json or \`\`\`).
3. No explanation, notes, or introductions.
4. Keep the destination and flow consistent with the overall trip.
5. If information is unavailable, use an empty string "" or empty array [].
6. Never omit required fields from the schema.
7. Ensure all arrays exist even if empty.

Expected JSON Schema for the regenerated day:
{
  "day": ${dayNumber},
  "title": "Theme or summary of the day",
  "activities": [
    {
      "time": "Time of activity, e.g. 9:00 AM",
      "place": "Name of the place/attraction",
      "description": "Short description of what to do",
      "cost": "Estimated cost, e.g. Free or ₹500",
      "tips": "Quick tip for visitors"
    }
  ]
}`
  });

  const prompt = `
Current Itinerary Destination: ${currentItinerary.destination}
Overall Trip Summary: ${currentItinerary.tripSummary}
Current details of Day ${dayNumber} to replace: ${JSON.stringify(currentItinerary.days.find(d => d.day === dayNumber) || {})}
User's request to modify Day ${dayNumber}: "${userRequest}"

Regenerate Day ${dayNumber} strictly following the instructions.
`;

  const apiCall = model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json"
    }
  });

  // Set timeout to 25 seconds
 console.log("Calling Gemini for regenerate...");

const response = await withTimeout(
  apiCall,
  25000,
  'Gemini API call timed out after 25 seconds'
);

console.log("Gemini regenerate completed.");

const text = await response.response.text();
return text;
}
