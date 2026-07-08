// backend/controllers/authController.js
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Helper function to sign JWT tokens
 * Uses the user ID as the payload and sets an expiration time of 30 days.
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, phone, password, role, languagePreference, location } = req.body;

  // 1. Check if the user already exists using their unique phone number
  const userExists = await User.findOne({ phone });
  if (userExists) {
    res.status(400);
    throw new Error('A user with this phone number already exists');
  }

  // 2. Create the user document (Mongoose model pre-save hook automatically hashes the password)
  const user = await User.create({
    name,
    phone,
    password,
    role,
    languagePreference,
    location,
  });

  if (user) {
    res.status(201).json({
      success: true,
      _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data received');
  }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { phone, password } = req.body;

  // 1. Find user by phone number and explicitly include the hidden password field for comparison
  const user = await User.findOne({ phone }).select('+password');

  // 2. Validate existence and verify password correctness using the schema method
  if (user && (await user.matchPassword(password))) {
    res.status(200).json({
      success: true,
      _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid phone number or password');
  }
});

// @desc    Get current user profile data
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = asyncHandler(async (req, res) => {
  // req.user was populated upstream by the `protect` middleware
  const user = await User.findById(req.user._id);

  if (user) {
    res.status(200).json({
      success: true,
      _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      languagePreference: user.languagePreference,
      location: user.location,
    });
  } else {
    res.status(404);
    throw new Error('User profiles not found');
  }
});