import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from '../controllers/favoriteController.js';

const router = express.Router();

// All routes are protected
router.get('/', protect, getFavorites);
router.post('/:animeId', protect, addFavorite);
router.delete('/:animeId', protect, removeFavorite);

export default router;
