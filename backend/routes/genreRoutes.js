import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { validate, genreSchema } from '../middleware/validation.js';
import {
  getAllGenres,
  getGenreById,
  createGenre,
  updateGenre,
  deleteGenre
} from '../controllers/genreController.js';

const router = express.Router();

router.get('/', getAllGenres);
router.get('/:id', getGenreById);
router.post('/', protect, authorizeRoles('admin'), validate(genreSchema), createGenre);
router.put('/:id', protect, authorizeRoles('admin'), validate(genreSchema), updateGenre);
router.delete('/:id', protect, authorizeRoles('admin'), deleteGenre);

export default router;
