import express from 'express';
import rateLimit from 'express-rate-limit';
import { register, login, getMe, logout } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// ===========================
// Rate Limiter for Login
// ===========================

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many login attempts. Please try again after 10 minutes.',
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// ===========================
// Public Routes
// ===========================

// Register new user
router.post('/register', register);

// Login user (with rate limiting)
router.post('/login', loginLimiter, login);

// ===========================
// Protected Routes
// ===========================

// Get current user profile
router.get('/me', protect, getMe);

// Logout user
router.post('/logout', protect, logout);

export default router;
