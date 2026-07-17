import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";


const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds to allow Gemini time to think
  headers: {
    'Content-Type': 'application/json'
  }
});

export const generateTripAPI = async (prompt) => {
  const response = await api.post('/generate', { prompt });
  return response.data;
};

export const regenerateDayAPI = async (currentItinerary, dayNumber, userRequest) => {
  const response = await api.post('/regenerate-day', { currentItinerary, dayNumber, userRequest });
  return response.data;
};

export default api;
