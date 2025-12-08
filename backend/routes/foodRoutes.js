import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import {
  getAllFood,
  getFoodById,
  createFood,
  updateFood,
  deleteFood
} from '../controllers/foodController.js';

const router = express.Router();

router.get('/', getAllFood);
router.get('/:id', getFoodById);
router.post('/', protect, authorizeRoles('admin'), createFood);
router.put('/:id', protect, authorizeRoles('admin'), updateFood);
router.delete('/:id', protect, authorizeRoles('admin'), deleteFood);

export default router;
