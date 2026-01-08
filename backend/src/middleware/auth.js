import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from './errorHandler.js';

/**
 * Protect routes - Verify JWT token
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    res.status(401);
    throw new Error('Not authorized to access this route');
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token
    req.user = await User.findById(decoded.id).select('-password');

    // Check if user exists
    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    // Check if user is blocked
    if (req.user.status === 'blocked') {
      res.status(403);
      throw new Error('Your account has been blocked');
    }

    next();
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized to access this route');
  }
});

/**
 * Role-based access control
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`User role '${req.user.role}' is not authorized to access this route`);
    }
    next();
  };
};

/**
 * Check if user owns the resource
 */
export const checkOwnership = (resourceField = 'ownerId') => {
  return asyncHandler(async (req, res, next) => {
    const resource = req.resource; // Resource should be attached to req by previous middleware

    if (!resource) {
      res.status(404);
      throw new Error('Resource not found');
    }

    // Admin can access all resources
    if (req.user.role === 'admin') {
      return next();
    }

    // Check ownership
    const resourceOwnerId = resource[resourceField]?.toString() || resource[resourceField];
    const userId = req.user._id.toString();

    if (resourceOwnerId !== userId) {
      res.status(403);
      throw new Error('Not authorized to access this resource');
    }

    next();
  });
};
