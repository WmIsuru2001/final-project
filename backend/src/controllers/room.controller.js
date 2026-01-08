import Room from '../models/Room.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * @desc    Get all rooms with filters and search
 * @route   GET /api/rooms
 * @access  Public
 */
export const getRooms = asyncHandler(async (req, res) => {
  const {
    search,
    university,
    minPrice,
    maxPrice,
    facilities,
    roomType,
    gender,
    availability = true,
    sortBy = 'createdAt',
    order = 'desc',
    page = 1,
    limit = 12
  } = req.query;

  // Build query
  const query = { availability };

  // Text search
  if (search) {
    query.$text = { $search: search };
  }

  // University filter
  if (university) {
    query.university = { $regex: university, $options: 'i' };
  }

  // Price range filter
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }

  // Facilities filter
  if (facilities) {
    const facilityArray = Array.isArray(facilities) ? facilities : [facilities];
    query.facilities = { $all: facilityArray };
  }

  // Room type filter
  if (roomType) {
    query.roomType = roomType;
  }

  // Gender filter
  if (gender && gender !== 'any') {
    query.gender = { $in: [gender, 'any'] };
  }

  // Pagination
  const skip = (page - 1) * limit;

  // Sorting
  const sortOptions = {};
  sortOptions[sortBy] = order === 'desc' ? -1 : 1;

  const rooms = await Room.find(query)
    .populate('ownerId', 'name email phone')
    .sort(sortOptions)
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
 * @desc    Search rooms by location (proximity to coordinates)
 * @route   GET /api/rooms/search
 * @access  Public
 */
export const searchRoomsByLocation = asyncHandler(async (req, res) => {
  const {
    longitude,
    latitude,
    maxDistance = 10000, // 10km default
    minPrice,
    maxPrice,
    facilities,
    limit = 20
  } = req.query;

  if (!longitude || !latitude) {
    res.status(400);
    throw new Error('Please provide longitude and latitude');
  }

  // Build query with geospatial search
  const query = {
    availability: true,
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(longitude), parseFloat(latitude)]
        },
        $maxDistance: parseInt(maxDistance)
      }
    }
  };

  // Price filter
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }

  // Facilities filter
  if (facilities) {
    const facilityArray = Array.isArray(facilities) ? facilities : [facilities];
    query.facilities = { $all: facilityArray };
  }

  const rooms = await Room.find(query)
    .populate('ownerId', 'name email phone')
    .limit(parseInt(limit));

  res.status(200).json({
    success: true,
    count: rooms.length,
    data: rooms
  });
});

/**
 * @desc    Get single room by ID
 * @route   GET /api/rooms/:id
 * @access  Public
 */
export const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id)
    .populate('ownerId', 'name email phone profileImage')
    .populate({
      path: 'reviews',
      populate: { path: 'studentId', select: 'name profileImage' },
      options: { sort: { createdAt: -1 }, limit: 10 }
    });

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  // Increment view count
  room.views += 1;
  await room.save();

  res.status(200).json({
    success: true,
    data: room
  });
});

/**
 * @desc    Create new room
 * @route   POST /api/rooms
 * @access  Private/Owner
 */
export const createRoom = asyncHandler(async (req, res) => {
  const roomData = {
    ...req.body,
    ownerId: req.user._id
  };

  const room = await Room.create(roomData);

  res.status(201).json({
    success: true,
    message: 'Room created successfully',
    data: room
  });
});

/**
 * @desc    Update room
 * @route   PUT /api/rooms/:id
 * @access  Private/Owner
 */
export const updateRoom = asyncHandler(async (req, res) => {
  let room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  // Check ownership (unless admin)
  if (room.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update this room');
  }

  room = await Room.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    message: 'Room updated successfully',
    data: room
  });
});

/**
 * @desc    Delete room
 * @route   DELETE /api/rooms/:id
 * @access  Private/Owner
 */
export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  // Check ownership (unless admin)
  if (room.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this room');
  }

  await room.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Room deleted successfully'
  });
});

/**
 * @desc    Update room availability
 * @route   PATCH /api/rooms/:id/availability
 * @access  Private/Owner
 */
export const updateAvailability = asyncHandler(async (req, res) => {
  const { availability } = req.body;

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  // Check ownership
  if (room.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update this room');
  }

  room.availability = availability;
  await room.save();

  res.status(200).json({
    success: true,
    message: `Room marked as ${availability ? 'available' : 'unavailable'}`,
    data: room
  });
});

/**
 * @desc    Get owner's rooms
 * @route   GET /api/rooms/owner/my-rooms
 * @access  Private/Owner
 */
export const getOwnerRooms = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;

  const query = { ownerId: req.user._id };
  if (status) query.status = status;

  const skip = (page - 1) * limit;

  const rooms = await Room.find(query)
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
 * @desc    Get featured rooms
 * @route   GET /api/rooms/featured
 * @access  Public
 */
export const getFeaturedRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find({ featured: true, availability: true })
    .populate('ownerId', 'name email')
    .sort({ rating: -1 })
    .limit(6);

  res.status(200).json({
    success: true,
    data: rooms
  });
});
