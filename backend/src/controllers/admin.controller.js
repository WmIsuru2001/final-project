import User from '../models/User.js';
import Room from '../models/Room.js';
import Booking from '../models/Booking.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  const { role, status, search, page = 1, limit = 10 } = req.query;

  // Build query
  const query = {};
  if (role) query.role = role;
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (page - 1) * limit;

  const users = await User.find(query)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await User.countDocuments(query);

  res.status(200).json({
    success: true,
    data: users,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

/**
 * @desc    Get user by ID
 * @route   GET /api/admin/users/:id
 * @access  Private/Admin
 */
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Get user statistics
  let stats = {};
  if (user.role === 'owner') {
    const roomCount = await Room.countDocuments({ ownerId: user._id });
    const bookingCount = await Booking.countDocuments({ ownerId: user._id });
    stats = { roomCount, bookingCount };
  } else if (user.role === 'student') {
    const bookingCount = await Booking.countDocuments({ studentId: user._id });
    stats = { bookingCount };
  }

  res.status(200).json({
    success: true,
    data: { ...user.toJSON(), stats }
  });
});

/**
 * @desc    Update user status
 * @route   PUT /api/admin/users/:id/status
 * @access  Private/Admin
 */
export const updateUserStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!['active', 'blocked', 'pending'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status value');
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Prevent admin from blocking themselves
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot change your own status');
  }

  user.status = status;
  await user.save();

  res.status(200).json({
    success: true,
    message: `User status updated to ${status}`,
    data: user
  });
});

/**
 * @desc    Delete user
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Prevent admin from deleting themselves
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot delete your own account');
  }

  // If owner, delete all their rooms
  if (user.role === 'owner') {
    await Room.deleteMany({ ownerId: user._id });
  }

  await user.deleteOne();

  res.status(200).json({
    success: true,
    message: 'User deleted successfully'
  });
});

/**
 * @desc    Get all rooms (admin view)
 * @route   GET /api/admin/rooms
 * @access  Private/Admin
 */
export const getAllRooms = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 10 } = req.query;

  const query = {};
  if (status) query.status = status;
  if (search) {
    query.$text = { $search: search };
  }

  const skip = (page - 1) * limit;

  const rooms = await Room.find(query)
    .populate('ownerId', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Room.countDocuments(query);

  res.status(200).json({
    success: true,
    data: rooms,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

/**
 * @desc    Update room status
 * @route   PUT /api/admin/rooms/:id/status
 * @access  Private/Admin
 */
export const updateRoomStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!['pending', 'approved', 'rejected'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status value');
  }

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  room.status = status;
  await room.save();

  res.status(200).json({
    success: true,
    message: `Room status updated to ${status}`,
    data: room
  });
});

/**
 * @desc    Delete room
 * @route   DELETE /api/admin/rooms/:id
 * @access  Private/Admin
 */
export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  await room.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Room deleted successfully'
  });
});

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalStudents,
    totalOwners,
    totalRooms,
    totalBookings,
    activeRooms,
    pendingBookings
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'owner' }),
    Room.countDocuments(),
    Booking.countDocuments(),
    Room.countDocuments({ availability: true }),
    Booking.countDocuments({ status: 'pending' })
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      totalStudents,
      totalOwners,
      totalRooms,
      totalBookings,
      activeRooms,
      pendingBookings
    }
  });
});
