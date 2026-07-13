// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import cropLogRoutes from './routes/cropLogRoutes.js';
import advisoryRoutes from './routes/advisoryRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

// Load environment variables immediately
dotenv.config();

// Initialize Database Connection
connectDB();

const app = express();

// ==========================================
// Global Middleware Stack
// ==========================================

// 1. Helmet: Secures Express apps by setting various HTTP headers.
// It mitigates common web vulnerabilities like Cross-Site Scripting (XSS).
app.use(helmet()); 

// 2. CORS: Controls which domains can access our API.
// For the hackathon, we allow all origins, but in production, we would restrict this to our frontend URL.
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? 'https://your-production-url.com' : '*',
  credentials: true 
}));

// 3. Body Parsers: Allows Express to understand incoming data.
app.use(express.json()); // Parses incoming JSON payloads (from React fetch/axios)
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded bodies (form submissions)

// 4. Morgan: HTTP request logger.
// In development, it prints colored logs to the terminal. In production, we'd log to a file.
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ==========================================
// Routes (We will expand these later)
app.use('/api/auth', authRoutes);
app.use('/api/crops', cropLogRoutes);
app.use('/api/advisories', advisoryRoutes);
app.use('/api/ai', aiRoutes);
// ==========================================

// Health Check Route - Crucial for deployment platforms (Render, AWS) to know the app is alive
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'success', 
    message: 'Kisan Alert API is running smoothly',
    timestamp: new Date().toISOString()
  });
});


// ==========================================
// Global Error Handler
// ==========================================
// This catches any errors thrown in our controllers and formats them consistently.
// It prevents the server from crashing on unhandled promise rejections.
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    // Only show the stack trace in development for security
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
});

// ==========================================
// Server Initialization
// ==========================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

