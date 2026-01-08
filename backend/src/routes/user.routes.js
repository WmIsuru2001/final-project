import express from 'express';
import {
  addToFavorites,
  removeFromFavorites,
  getFavorites
} from '../controllers/user.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { idValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes are protected
router.use(protect);
router.use(authorize('student'));

router.get('/favorites', getFavorites);
router.post('/favorites/:roomId', idValidation, addToFavorites);
router.delete('/favorites/:roomId', idValidation, removeFromFavorites);

export default router;
