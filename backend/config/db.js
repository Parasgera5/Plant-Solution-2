// backend/config/db.js
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Mongoose handles connection pooling automatically in the background
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Exit process with failure code (1) if the database fails to connect. 
    // In production, Docker or PM2 will catch this and attempt a restart.
    process.exit(1); 
  }
};

export default connectDB;