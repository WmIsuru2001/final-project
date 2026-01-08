import User from '../models/User.js';
import Room from '../models/Room.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * @desc    Add room to favorites
 * @route   POST /api/users/favorites/:roomId
 * @access  Private/Student
 */
export const addToFavorites = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  // Check if room exists
  const room = await Room.findById(roomId);
  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  const user = await User.findById(req.user._id);

  // Check if already in favorites
  if (user.favorites.includes(roomId)) {
    res.status(400);
    throw new Error('Room already in favorites');
  }

  user.favorites.push(roomId);
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Room added to favorites',
    data: user.favorites
  });
});

/**
 * @desc    Remove room from favorites
 * @route   DELETE /api/users/favorites/:roomId
 * @access  Private/Student
 */
export const removeFromFavorites = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  const user = await User.findById(req.user._id);

  user.favorites = user.favorites.filter(fav => fav.toString() !== roomId);
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Room removed from favorites',
    data: user.favorites
  });
});

/**
 * @desc    Get user's favorite rooms
 * @route   GET /api/users/favorites
 * @access  Private/Student
 */
export const getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'favorites',
    select: 'title description price address images rating university availability'
  });

  res.status(200).json({
    success: true,
    data: user.favorites
  });
});
