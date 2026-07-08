// backend/middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/User.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Read the token from the standard HTTP Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Split "Bearer <token_string>" to get just the token string
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify the token signature against our secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch the user from DB using the ID inside the token payload, omitting the password field
      req.user = await User.findById(decoded.id);

      if (!req.user) {
        res.status(401);
        throw new Error('Not authorized, user not found');
      }

      return next(); // Pass control to the next controller function
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token validation failed');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token provided');
  }
});

/**
 * Middleware to restrict route access to specific roles.
 * Usage: authorize('admin', 'expert')
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403); // Forbidden
      throw new Error(`Role (${req.user?.role || 'Guest'}) is not authorized to access this resource`);
    }
    next();
  };
};