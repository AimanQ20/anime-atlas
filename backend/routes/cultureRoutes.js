import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import {
  getAllCulture,
  getCultureById,
  createCulture,
  updateCulture,
  deleteCulture
} from '../controllers/cultureController.js';

const router = express.Router();

router.get('/', getAllCulture);
router.get('/:id', getCultureById);
router.post('/', protect, authorizeRoles('admin'), createCulture);
router.put('/:id', protect, authorizeRoles('admin'), updateCulture);
router.delete('/:id', protect, authorizeRoles('admin'), deleteCulture);

export default router;
