import express from 'express';
import {
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  deleteBooking
} from '../controllers/booking.controller.js';
import { protect, authorize } from '../middleware/auth.js';
import { bookingValidation, idValidation } from '../middleware/validation.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.post('/', authorize('student'), bookingValidation, createBooking);
router.get('/my-bookings', getMyBookings);
router.get('/:id', idValidation, getBookingById);
router.put('/:id/status', authorize('owner', 'admin'), idValidation, updateBookingStatus);
router.put('/:id/cancel', authorize('student', 'admin'), idValidation, cancelBooking);
router.delete('/:id', authorize('admin'), idValidation, deleteBooking);

export default router;
