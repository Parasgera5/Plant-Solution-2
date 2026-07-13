// backend/controllers/cropLogController.js
import asyncHandler from '../utils/asyncHandler.js';
import CropLog from '../models/CropLog.js';
import { analyzeCropImage } from '../services/aiService.js';

// @desc    Upload crop image, get AI diagnosis, and save log
// @route   POST /api/crops/diagnose
// @access  Private (Farmer only)
export const diagnoseCrop = asyncHandler(async (req, res) => {
  // 1. Ensure a file was actually uploaded
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image of the crop');
  }

  const { cropType } = req.body;
  if (!cropType) {
    res.status(400);
    throw new Error('Please specify the crop type (e.g., Wheat, Rice)');
  }

  // Double check that auth middleware passed user data correctly
  if (!req.user || !req.user._id) {
    res.status(401);
    throw new Error('Not authorized, user credentials missing context');
  }

  try {
    console.log(`[Diagnostic Engine] Processing ${cropType} image for user: ${req.user._id}`);
    
    // 2. Send the image buffer directly to our AI service
    const aiResult = await analyzeCropImage(req.file.buffer, req.file.mimetype);
    
    // Safeguard against malformed JSON structure from AI service
    const diseaseName = aiResult?.diseaseName || 'Undetermined Condition';
    const confidenceScore = aiResult?.confidenceScore || 0;
    const treatmentRecommendation = aiResult?.treatmentRecommendation || 'No immediate treatment parameters returned. Monitor crop closely.';

    // 3. Save the interaction to the database
    const newLog = await CropLog.create({
      farmer: req.user._id,
      cropType: cropType,
      mediaUrl: 'pending_cloud_upload_url', 
      aiDiagnosis: {
        diseaseName,
        confidenceScore,
        treatmentRecommendation,
      },
      status: 'AI Analyzed'
    });

    // 4. Send the successful response back to the frontend
    res.status(201).json({
      success: true,
      data: newLog
    });

  } catch (error) {
    console.error("Error inside diagnoseCrop controller execution:", error);
    res.status(500).json({ 
      success: false, 
      message: error.message || "Failed to process AI diagnostics on crop canvas." 
    });
  }
});

// @desc    Get all crop logs for the logged-in farmer
// @route   GET /api/crops/my-logs
// @access  Private
export const getMyCropLogs = asyncHandler(async (req, res) => {
  // Find all logs matching the user ID, sort by newest first
  const logs = await CropLog.find({ farmer: req.user._id }).sort({ createdAt: -1 });
  
  res.status(200).json({
    success: true,
    count: logs.length,
    data: logs
  });
});