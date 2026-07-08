// backend/models/Advisory.js
import mongoose from 'mongoose';

const advisorySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Weather Alert', 'Crop Recommendation', 'Fertilizer Guide'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    targetRegion: {
      state: String,
      district: String, // Allows targeting specific districts for localized alerts
    },
    isActive: {
      type: Boolean,
      default: true,
    }
  },
  {
    timestamps: true,
  }
);

const Advisory = mongoose.model('Advisory', advisorySchema);
export default Advisory;