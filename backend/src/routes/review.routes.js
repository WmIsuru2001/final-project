import express from 'express';
import {
  createReview,
  getRoomReviews,
  getMyReviews,
  updateReview,
  deleteReview,
  markHelpful
} from '../controllers/review.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { reviewValidation, idValidation } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/room/:roomId', idValidation, getRoomReviews);

// Protected routes
router.post('/', protect, authorize('student'), reviewValidation, createReview);
router.get('/my-reviews', protect, authorize('student'), getMyReviews);
router.put('/:id', protect, authorize('student'), idValidation, updateReview);
router.delete('/:id', protect, authorize('student', 'admin'), idValidation, deleteReview);
router.put('/:id/helpful', protect, idValidation, markHelpful);

export default router;
