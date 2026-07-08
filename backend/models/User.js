// backend/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required for SMS alerts'],
      unique: true, // No two users can have the same phone number
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false, // Security: Never return the password in standard queries
    },
    role: {
      type: String,
      enum: ['farmer', 'expert', 'admin'],
      default: 'farmer',
    },
    languagePreference: {
      type: String,
      default: 'en', // e.g., 'hi' for Hindi, 'te' for Telugu
    },
    location: {
      state: String,
      district: String,
      // For hyper-local weather, storing coordinates is best practice
      coordinates: {
        lat: Number,
        lng: Number,
      }
    }
  },
  {
    timestamps: true, // Automatically creates 'createdAt' and 'updatedAt' fields
  }
);

// ==========================================
// Mongoose Pre-Save Hook (Middleware)
// ==========================================
// Before saving a user, if the password was modified, hash it.
// Why? We NEVER store plain-text passwords in production.
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Helper method to compare passwords during login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;