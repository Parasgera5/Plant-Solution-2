// backend/controllers/advisoryController.js
import asyncHandler from '../utils/asyncHandler.js';
import Advisory from '../models/Advisory.js';
import User from '../models/User.js';

// @desc    Create a new advisory/alert
// @route   POST /api/advisories
// @access  Private (Admin & Expert only)
export const createAdvisory = asyncHandler(async (req, res) => {
  const { type, title, message, targetRegion } = req.body;

  if (!title || !message || !type) {
    res.status(400);
    throw new Error('Please provide type, title, and message for the advisory');
  }

  // 1. Save the advisory to the database
  const advisory = await Advisory.create({
    type,
    title,
    message,
    targetRegion: {
      state: targetRegion?.state || null,
      district: targetRegion?.district || null,
    },
  });

  // ==========================================
  // PRODUCTION INTEGRATION POINT: SMS GATEWAY
  // ==========================================
  // In a fully deployed environment for the Indian market, you would trigger an 
  // asynchronous job here using a service like Twilio or MSG91.
  // 
  // Example Logic:
  // 1. Find all users where role === 'farmer' and location matches targetRegion
  // 2. Map their phone numbers.
  // 3. Send bulk SMS: "Kisan Alert: [Title] - [Message]"
  // 
  // We keep this decoupled from the main thread so the API responds instantly,
  // even if sending 10,000 SMS messages takes a few minutes in the background.

  res.status(201).json({
    success: true,
    data: advisory,
  });
});

// @desc    Get active advisories tailored to the logged-in user
// @route   GET /api/advisories
// @access  Private
export const getActiveAdvisories = asyncHandler(async (req, res) => {
  // Extract the user's location from the token payload (attached by auth middleware)
  const { state, district } = req.user.location || {};

  // Build a smart query: Fetch alerts that are active AND match the user's location,
  // OR alerts that are meant for everyone (where state/district are null).
  const query = {
    isActive: true,
    $or: [
      { 'targetRegion.state': null }, // Pan-India broadcast
      { 'targetRegion.state': state, 'targetRegion.district': null }, // State-wide broadcast
      { 'targetRegion.state': state, 'targetRegion.district': district }, // District-specific broadcast
    ],
  };

  const advisories = await Advisory.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: advisories.length,
    data: advisories,
  });
});