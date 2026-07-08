// backend/utils/asyncHandler.js

/**
 * Wraps an asynchronous Express route handler to catch any rejected promises 
 * and pass them automatically to the global error middleware.
 * * Why this over standard try-catch?
 * It keeps controller files clean, readable, and perfectly uniform.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;