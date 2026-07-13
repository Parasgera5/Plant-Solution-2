// backend/services/aiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Google Generative AI SDK
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Resilient helper to handle multimodal generation with fallback execution blocks
 */
async function callGeminiModel(modelName, prompt, imageParts) {
  const model = genAI.getGenerativeModel({ model: modelName });
  return await model.generateContent([prompt, ...imageParts]);
}

/**
 * @desc Analyzes a crop image buffer to diagnose plant diseases using Gemini Vision
 * @param {Buffer} imageBuffer - The raw file buffer from multer
 * @param {string} mimeType - The mime type of the uploaded file (e.g., 'image/jpeg')
 * @returns {Promise<Object>} The parsed diagnosis matching schema expectations
 */
export const analyzeCropImage = async (imageBuffer, mimeType) => {
  const primaryModel = 'gemini-3.5-flash';
  const fallbackModel = 'gemini-2.0-flash';

  // Format the file buffer for Gemini's structural inline data format
  const imageParts = [
    {
      inlineData: {
        data: imageBuffer.toString('base64'),
        mimeType: mimeType,
      },
    },
  ];

  const prompt = `
    You are an expert plant pathologist and agronomist. 
    Analyze this crop image carefully to find signs of disease, nutrient deficiencies, or pest infestations.
    
    Respond ONLY with a valid, raw JSON object matching this exact structure:
    {
      "diseaseName": "Name of the disease or 'Healthy'",
      "confidenceScore": 85,
      "treatmentRecommendation": "Clear, bulleted step-by-step treatment instructions or maintenance advice."
    }
  `;

  try {
    // Attempt execution with the primary model
    const result = await callGeminiModel(primaryModel, prompt, imageParts);
    const text = result.response.text();
    if (!text) throw new Error("Primary model returned an empty string response.");

    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);

  } catch (error) {
    // Catch service temporary overloads and drop back down to the stable standard model
    if (error.status === 503) {
      console.warn(`[AI Service] 503 Overload on ${primaryModel}. Recovering via ${fallbackModel}...`);
      
      const fallbackResult = await callGeminiModel(fallbackModel, prompt, imageParts);
      const fallbackText = fallbackResult.response.text();
      if (!fallbackText) throw new Error("Fallback model returned an empty string response.");

      const cleanJson = fallbackText.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJson);
    }
    
    // Bubble up any unrelated syntax or authorization issues
    throw error;
  }
};