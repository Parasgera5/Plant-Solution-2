// backend/models/CropLog.js
import mongoose from 'mongoose';

const cropLogSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // Relational link: Ties this log to a specific farmer
    },
    cropType: {
      type: String,
      required: true,
    },
    mediaUrl: {
      type: String, // URL to the uploaded photo/audio (e.g., Cloudinary/AWS S3 link)
    },
    aiDiagnosis: {
      diseaseName: String,
      confidenceScore: Number,
      treatmentRecommendation: String, // What the Gemini AI suggests
    },
    status: {
      type: String,
      enum: ['Pending AI', 'AI Analyzed', 'Expert Reviewing', 'Resolved'],
      default: 'Pending AI',
    },
    expertNotes: {
      type: String, // If a Rythu Seva Kendra expert overrides/adds to the AI
    }
  },
  {
    timestamps: true,
  }
);

const CropLog = mongoose.model('CropLog', cropLogSchema);
export default CropLog;