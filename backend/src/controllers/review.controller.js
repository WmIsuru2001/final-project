import Review from '../models/Review.js';
import Room from '../models/Room.js';
import Booking from '../models/Booking.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * @desc    Create review for a room
 * @route   POST /api/reviews
 * @access  Private/Student
 */
export const createReview = asyncHandler(async (req, res) => {
  const { roomId, rating, comment, cleanliness, location, facilities, valueForMoney } = req.body;

  // Check if room exists
  const room = await Room.findById(roomId);
  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }

  // Check if student has booked this room
  const hasBooked = await Booking.findOne({
    roomId,
    studentId: req.user._id,
    status: { $in: ['confirmed', 'completed'] }
  });

  if (!hasBooked) {
    res.status(400);
    throw new Error('You can only review rooms you have booked');
  }

  // Check if review already exists
  const existingReview = await Review.findOne({
    roomId,
    studentId: req.user._id
  });

  if (existingReview) {
    res.status(400);
    throw new Error('You have already reviewed this room');
  }

  // Create review
  const review = await Review.create({
    roomId,
    studentId: req.user._id,
    rating,
    comment,
    cleanliness,
    location,
    facilities,
    valueForMoney
  });

  const populatedReview = await Review.findById(review._id)
    .populate('studentId', 'name profileImage')
    .populate('roomId', 'title');

  res.status(201).json({
    success: true,
    message: 'Review created successfully',
    data: populatedReview
  });
});

/**
 * @desc    Get reviews for a room
 * @route   GET /api/reviews/room/:roomId
 * @access  Public
 */
export const getRoomReviews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const skip = (page - 1) * limit;

  const reviews = await Review.find({ 
    roomId: req.params.roomId,
    status: 'approved'
  })
    .populate('studentId', 'name profileImage')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Review.countDocuments({ 
    roomId: req.params.roomId,
    status: 'approved'
  });

  res.status(200).json({
    success: true,
    data: reviews,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

/**
 * @desc    Get user's reviews
 * @route   GET /api/reviews/my-reviews
 * @access  Private/Student
 */
export const getMyReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ studentId: req.user._id })
    .populate('roomId', 'title images address')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: reviews
  });
});

/**
 * @desc    Update review
 * @route   PUT /api/reviews/:id
 * @access  Private/Student
 */
export const updateReview = asyncHandler(async (req, res) => {
  let review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  // Check ownership
  if (review.studentId.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this review');
  }

  const { rating, comment, cleanliness, location, facilities, valueForMoney } = req.body;

  review.rating = rating || review.rating;
  review.comment = comment || review.comment;
  review.cleanliness = cleanliness || review.cleanliness;
  review.location = location || review.location;
  review.facilities = facilities || review.facilities;
  review.valueForMoney = valueForMoney || review.valueForMoney;

  await review.save();

  res.status(200).json({
    success: true,
    message: 'Review updated successfully',
    data: review
  });
});

/**
 * @desc    Delete review
 * @route   DELETE /api/reviews/:id
 * @access  Private/Student
 */
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  // Check ownership or admin
  const isOwner = review.studentId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('Not authorized to delete this review');
  }

  await review.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Review deleted successfully'
  });
});

/**
 * @desc    Mark review as helpful
 * @route   PUT /api/reviews/:id/helpful
 * @access  Private
 */
export const markHelpful = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  review.helpful += 1;
  await review.save();

  res.status(200).json({
    success: true,
    data: review
  });
});
