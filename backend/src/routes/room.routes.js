import express from 'express';
import {
  getRooms,
  searchRoomsByLocation,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  updateAvailability,
  getOwnerRooms,
  getFeaturedRooms
} from '../controllers/room.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { roomValidation, idValidation } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', getRooms);
router.get('/search', searchRoomsByLocation);
router.get('/featured', getFeaturedRooms);
router.get('/:id', idValidation, getRoomById);

// Protected routes - Owner
router.post('/', protect, authorize('owner', 'admin'), roomValidation, createRoom);
router.get('/owner/my-rooms', protect, authorize('owner'), getOwnerRooms);
router.put('/:id', protect, authorize('owner', 'admin'), idValidation, updateRoom);
router.delete('/:id', protect, authorize('owner', 'admin'), idValidation, deleteRoom);
router.patch('/:id/availability', protect, authorize('owner', 'admin'), idValidation, updateAvailability);

export default router;
