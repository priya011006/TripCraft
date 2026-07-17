import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateTripRouter from './routes/generateTrip.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend development
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

// Body parser
app.use(express.json());

// API Routes
app.use('/api', generateTripRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    error: 'An unexpected error occurred on the server.',
    details: err.message
  });
});

app.listen(PORT, () => {
  console.log(`TripCraft Server is running on port ${PORT}`);
});
