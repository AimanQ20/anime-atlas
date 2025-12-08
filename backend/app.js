import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import authRoutes from './routes/authRoutes.js';
import animeRoutes from './routes/animeRoutes.js';
import favoriteRoutes from './routes/favoriteRoutes.js';
import genreRoutes from './routes/genreRoutes.js';
import foodRoutes from './routes/foodRoutes.js';
import cultureRoutes from './routes/cultureRoutes.js';
import testRoutes from './routes/testRoutes.js';

// Create Express app
const app = express();

// ===========================
// Security Middleware
// ===========================

// Set security HTTP headers
app.use(helmet());

// ===========================
// CORS Configuration
// ===========================

const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // Enable preflight for all routes

// ===========================
// Body Parser Middleware
// ===========================

// Parse JSON request body
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded request body
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ===========================
// Logging Middleware
// ===========================

// Development logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Production logging
if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
}

// ===========================
// Compression Middleware
// ===========================

// Compress response bodies
app.use(compression());

// ===========================
// Routes
// ===========================

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Anime Atlas API is running! 🚀',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API welcome route
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Anime Atlas API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
    },
  });
});

// ===========================
// API Routes
// ===========================

app.use('/api/auth', authRoutes);
app.use('/api/anime', animeRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/culture', cultureRoutes);
app.use('/api/test', testRoutes);

// ===========================
// Error Handling
// ===========================

// Handle 404 - Route not found
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

export default app;
