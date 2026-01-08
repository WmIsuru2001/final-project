import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getAllRooms,
  updateRoomStatus,
  deleteRoom,
  getDashboardStats
} from '../controllers/admin.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { idValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

// User management
router.get('/users', getAllUsers);
router.get('/users/:id', idValidation, getUserById);
router.put('/users/:id/status', idValidation, updateUserStatus);
router.delete('/users/:id', idValidation, deleteUser);

// Room management
router.get('/rooms', getAllRooms);
router.put('/rooms/:id/status', idValidation, updateRoomStatus);
router.delete('/rooms/:id', idValidation, deleteRoom);

// Dashboard stats
router.get('/stats', getDashboardStats);

export default router;
