// backend/services/aiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the SDK. We do this outside the function so it only happens once.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyzes a crop image using Gemini Pro Vision (or Gemini 1.5 Flash/Pro)
 * @param {Buffer} imageBuffer - The image file buffered in memory
 * @param {String} mimeType - e.g., 'image/jpeg' or 'image/png'
 * @returns {Object} JSON payload with diagnosis
 */
export const analyzeCropImage = async (imageBuffer, mimeType) => {
  // We use gemini-1.5-flash as it is highly cost-effective, fast, and excellent for multimodal tasks.
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  // Convert the buffer to the inlineData format Gemini expects
  const imageParts = [
    {
      inlineData: {
        data: imageBuffer.toString('base64'),
        mimeType
      }
    }
  ];

  // A highly constrained prompt to ensure we get a predictable, parseable JSON string back.
  // This strict instruction set minimizes token overhead.
  const prompt = `
    You are an expert agricultural botanist and plant pathologist. 
    Analyze this image of a crop. 
    Respond ONLY with a valid, raw JSON object (no markdown, no backticks). 
    The JSON must strictly follow this structure:
    {
      "diseaseName": "Name of the disease or 'Healthy'",
      "confidenceScore": 0.95,
      "treatmentRecommendation": "Brief, actionable advice for the farmer"
    }
  `;

  try {
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();
    
    // Parse the JSON. We might need to clean up potential markdown formatting 
    // if the model disobeys the prompt slightly.
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);

  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('AI Engine failed to analyze the image');
  }
};