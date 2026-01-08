import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * @desc    Create new booking
 * @route   POST /api/bookings
 * @access  Private/Student
 */
export const createBooking = asyncHandler(async (req, res) => {
  const { roomId, checkInDate, duration, message } = req.body;

  // Check if room exists and is available
  const room = await Room.findById(roomId);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  if (!room.availability) {
    res.status(400);
    throw new Error('Room is not available');
  }

  // Calculate total price
  const totalPrice = room.price * duration;

  // Calculate checkout date
  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkIn);
  checkOut.setMonth(checkOut.getMonth() + duration);

  const booking = await Booking.create({
    roomId,
    studentId: req.user._id,
    ownerId: room.ownerId,
    checkInDate: checkIn,
    checkOutDate: checkOut,
    duration,
    totalPrice,
    message
  });

  const populatedBooking = await Booking.findById(booking._id)
    .populate('roomId', 'title address price images')
    .populate('studentId', 'name email phone')
    .populate('ownerId', 'name email phone');

  res.status(201).json({
    success: true,
    message: 'Booking created successfully',
    data: populatedBooking
  });
});

/**
 * @desc    Get user's bookings
 * @route   GET /api/bookings/my-bookings
 * @access  Private
 */
export const getMyBookings = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;

  const query = {};

  // Filter based on user role
  if (req.user.role === 'student') {
    query.studentId = req.user._id;
  } else if (req.user.role === 'owner') {
    query.ownerId = req.user._id;
  }

  if (status) query.status = status;

  const skip = (page - 1) * limit;

  const bookings = await Booking.find(query)
    .populate('roomId', 'title address price images')
    .populate('studentId', 'name email phone')
    .populate('ownerId', 'name email phone')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Booking.countDocuments(query);

  res.status(200).json({
    success: true,
    data: bookings,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

/**
 * @desc    Get booking by ID
 * @route   GET /api/bookings/:id
 * @access  Private
 */
export const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('roomId')
    .populate('studentId', 'name email phone')
    .populate('ownerId', 'name email phone');

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Check authorization
  const isStudent = booking.studentId._id.toString() === req.user._id.toString();
  const isOwner = booking.ownerId._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isStudent && !isOwner && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to view this booking');
  }

  res.status(200).json({
    success: true,
    data: booking
  });
});

/**
 * @desc    Update booking status
 * @route   PUT /api/bookings/:id/status
 * @access  Private/Owner
 */
export const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status');
  }

  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Only owner or admin can update status
  const isOwner = booking.ownerId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to update this booking');
  }

  booking.status = status;
  await booking.save();

  res.status(200).json({
    success: true,
    message: `Booking ${status}`,
    data: booking
  });
});

/**
 * @desc    Cancel booking
 * @route   PUT /api/bookings/:id/cancel
 * @access  Private/Student
 */
export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Check if student owns the booking
  if (booking.studentId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to cancel this booking');
  }

  if (booking.status === 'completed') {
    res.status(400);
    throw new Error('Cannot cancel completed booking');
  }

  booking.status = 'cancelled';
  await booking.save();

  res.status(200).json({
    success: true,
    message: 'Booking cancelled successfully',
    data: booking
  });
});

/**
 * @desc    Delete booking
 * @route   DELETE /api/bookings/:id
 * @access  Private/Admin
 */
export const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  await booking.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Booking deleted successfully'
  });
});
