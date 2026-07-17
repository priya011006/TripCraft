import dotenv from 'dotenv';
import { generateItinerary } from '../services/gemini.js';

dotenv.config();

async function runTest() {
  console.log('Testing Gemini connection...');
  if (!process.env.GEMINI_API_KEY) {
    console.log('WARNING: GEMINI_API_KEY is not defined in the environment.');
    console.log('Please set GEMINI_API_KEY in your .env file to run a live test.');
    return;
  }

  try {
    const response = await generateItinerary('I want a 1-day trip to Goa, beach focus.');
    console.log('SUCCESS! Raw response from Gemini:');
    console.log(response);
  } catch (error) {
    console.error('ERROR during Gemini test:', error);
  }
}

runTest();
