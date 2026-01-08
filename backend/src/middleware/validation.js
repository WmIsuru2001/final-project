import { body, param, query, validationResult } from 'express-validator';

/**
 * Handle validation errors
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

/**
 * Validation rules for user registration
 */
export const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  
  body('role')
    .optional()
    .isIn(['student', 'owner']).withMessage('Role must be either student or owner'),
  
  validate
];

/**
 * Validation rules for user login
 */
export const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required'),
  
  validate
];

/**
 * Validation rules for room creation
 */
export const roomValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  
  body('price')
    .notEmpty().withMessage('Price is required')
    .isNumeric().withMessage('Price must be a number')
    .isFloat({ min: 0 }).withMessage('Price cannot be negative'),
  
  body('address')
    .trim()
    .notEmpty().withMessage('Address is required'),
  
  body('university')
    .trim()
    .notEmpty().withMessage('University is required'),
  
  body('location.coordinates')
    .isArray({ min: 2, max: 2 }).withMessage('Coordinates must be an array of [longitude, latitude]'),
  
  body('location.coordinates.*')
    .isNumeric().withMessage('Coordinates must be numbers'),
  
  body('facilities')
    .optional()
    .isArray().withMessage('Facilities must be an array'),
  
  body('images')
    .optional()
    .isArray().withMessage('Images must be an array'),
  
  body('roomType')
    .optional()
    .isIn(['single', 'shared', 'studio', 'apartment']).withMessage('Invalid room type'),
  
  body('gender')
    .optional()
    .isIn(['male', 'female', 'any']).withMessage('Invalid gender option'),
  
  validate
];

/**
 * Validation rules for booking
 */
export const bookingValidation = [
  body('roomId')
    .notEmpty().withMessage('Room ID is required')
    .isMongoId().withMessage('Invalid room ID'),
  
  body('checkInDate')
    .notEmpty().withMessage('Check-in date is required')
    .isISO8601().withMessage('Invalid date format'),
  
  body('duration')
    .notEmpty().withMessage('Duration is required')
    .isInt({ min: 1, max: 12 }).withMessage('Duration must be between 1 and 12 months'),
  
  body('message')
    .optional()
    .isLength({ max: 500 }).withMessage('Message cannot exceed 500 characters'),
  
  validate
];

/**
 * Validation rules for review
 */
export const reviewValidation = [
  body('roomId')
    .notEmpty().withMessage('Room ID is required')
    .isMongoId().withMessage('Invalid room ID'),
  
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  
  body('comment')
    .trim()
    .notEmpty().withMessage('Comment is required')
    .isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters'),
  
  validate
];

/**
 * Validation for MongoDB ObjectId params
 */
export const idValidation = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  validate
];
