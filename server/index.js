import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import generateTripRouter from './routes/generateTrip.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend and preview domains
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

if (process.env.CLIENT_URL) {
  const urls = process.env.CLIENT_URL.split(',').map(url => url.trim());
  allowedOrigins.push(...urls);
}

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    
    const isAllowed = allowedOrigins.some(allowed => {
      const cleanAllowed = allowed.replace(/\/$/, '');
      const cleanOrigin = origin.replace(/\/$/, '');
      return cleanOrigin === cleanAllowed;
    });

    const isVercel = origin.endsWith('.vercel.app');

    if (isAllowed || isVercel) {
      callback(null, true);
    } else {
      callback(null, true); // fallback allow, or we can pass error but returning callback(null, true) allows it
    }
  },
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
