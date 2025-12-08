import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { validate, animeSchema, animeUpdateSchema } from '../middleware/validation.js';
import {
  getAllAnime,
  getAnimeById,
  createAnime,
  updateAnime,
  deleteAnime,
} from '../controllers/animeController.js';

const router = express.Router();

// Public routes
router.get('/', getAllAnime);
router.get('/:id', getAnimeById);

// Protected routes (require authentication)
router.post('/add', protect, validate(animeSchema), createAnime);
router.post('/', protect, authorizeRoles('admin'), validate(animeSchema), createAnime);
router.patch('/:id', protect, validate(animeUpdateSchema), updateAnime);
router.put('/:id', protect, authorizeRoles('admin'), validate(animeSchema), updateAnime);
router.delete('/:id', protect, authorizeRoles('admin'), deleteAnime);

export default router;
