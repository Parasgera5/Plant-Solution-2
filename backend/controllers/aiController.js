// backend/controllers/aiController.js
import asyncHandler from '../utils/asyncHandler.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables immediately

// Initialize Gemini SDK
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Resilient helper function to execute content generation with a secondary model fallback on 503 failures.
 */
async function generateResilientContent(prompt, imageParts = null) {
  const primaryModel = 'gemini-3.5-flash';
  const fallbackModel = 'gemini-2.0-flash';

  try {
    const model = genAI.getGenerativeModel({ model: primaryModel });
    if (imageParts) {
      return await model.generateContent([prompt, ...imageParts]);
    }
    return await model.generateContent(prompt);
  } catch (error) {
    if (error.status === 503) {
      console.warn(`[Gemini SDK] 503 Service Unavailable on ${primaryModel}. Falling back to ${fallbackModel}...`);
      const model = genAI.getGenerativeModel({ model: fallbackModel });
      if (imageParts) {
        return await model.generateContent([prompt, ...imageParts]);
      }
      return await model.generateContent(prompt);
    }
    throw error;
  }
}

// @desc    Identify a plant / detect disease from an image + weather context
// @route   POST /api/ai/identify
export const identifyPlant = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  try {
    const { weatherContext } = req.body;
    const imageParts = [{
      inlineData: { data: req.file.buffer.toString('base64'), mimeType: req.file.mimetype }
    }];

    console.log("Analyzing image with weather:", weatherContext);

    const prompt = `
    You are an expert botanist and crop disease specialist. Analyze this image and the user's local weather: ${weatherContext || 'Weather information unavailable'}.
    Identify the plant, detect if there are any visible signs of pests, nutrient deficiencies, or structural diseases.
    Respond ONLY with a valid, raw JSON object matching this exact structure:
    {
      "name": "Common Plant Name",
      "scientific": "Scientific Name",
      "edible": true,
      "medicinal": "Brief medicinal uses",
      "habitatCheck": "Brief explanation of if it thrives in the provided weather context"
    }
    `;

    const result = await generateResilientContent(prompt, imageParts);
    
    const text = result.response.text();
    if (!text) throw new Error("Gemini returned an empty response string.");

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.status(200).json({ success: true, data: JSON.parse(cleanJson) });
    
  } catch (error) {
    console.error("AI Identify/Disease Controller Error:", error);
    res.status(500).json({ message: error.message || "Internal Server Error during plant diagnosis." });
  }
});

// @desc    Generate a localized care plan
// @route   POST /api/ai/care-plan
export const generateCarePlan = asyncHandler(async (req, res) => {
  const { plant, weatherContext } = req.body;

  if (!plant) {
    res.status(400);
    throw new Error('Plant name parameter is required.');
  }

  try {
    const prompt = `
    You are an expert agronomist. Generate a structured agricultural care plan for ${plant} given this real-time local weather context: ${weatherContext || 'Weather information unavailable'}.
    Respond ONLY with a valid, raw JSON object matching this exact structure:
    {
      "suitability": "High/Moderate/Low",
      "water": "Specific watering instructions based on the weather",
      "sunlight": "Sunlight requirements",
      "schedule": [
        { "phase": "Week 1-2 (Establishment)", "action": "Step 1" },
        { "phase": "Week 3+ (Growth)", "action": "Step 2" }
      ]
    }
    `;

    const result = await generateResilientContent(prompt);
    const text = result.response.text();
    if (!text) throw new Error("Gemini returned an empty response string.");

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.status(200).json({ success: true, data: JSON.parse(cleanJson) });
  } catch (error) {
    console.error("AI Care Plan Controller Error:", error);
    res.status(500).json({ message: error.message || "Failed to generate care plan." });
  }
});

// @desc    Recommend a smart crop based on location metrics
// @route   POST /api/ai/smart-crop
export const getSmartCrop = asyncHandler(async (req, res) => {
  const { weatherContext } = req.body;

  try {
    const prompt = `
    You are an agricultural advisor. Suggest the most profitable and resilient crop based on this local weather and soil context: ${weatherContext || 'Weather information unavailable'}.
    Respond ONLY with a valid, raw JSON object matching this exact structure:
    {
      "crop": "Name of crop",
      "soilMoisture": "Analysis of moisture",
      "temp": "Analysis of temp",
      "reason": "Why this crop is best for these exact conditions"
    }
    `;

    const result = await generateResilientContent(prompt);
    const text = result.response.text();
    if (!text) throw new Error("Gemini returned an empty response string.");

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.status(200).json({ success: true, data: JSON.parse(cleanJson) });
  } catch (error) {
    console.error("AI Smart Crop Controller Error:", error);
    res.status(500).json({ message: error.message || "Failed to calculate optimal crop options." });
  }
});