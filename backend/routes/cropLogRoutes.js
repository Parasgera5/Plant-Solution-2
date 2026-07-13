// backend/routes/cropRoutes.js
import express from 'express';
import { diagnoseCrop, getMyCropLogs } from '../controllers/cropLogController.js';
import { protect } from '../middlewares/authMiddleware.js'; // Verify double dot directory pathing matches your tree
import multer from 'multer';

const router = express.Router();

// Using memory storage configuration to preserve binary streams for Gemini
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit padding to avoid size drops
});

// CRITICAL path sequence: Auth Validation -> File Streaming Parsing -> Business Logic execution
router.post('/diagnose', protect, upload.single('image'), diagnoseCrop);
router.get('/my-logs', protect, getMyCropLogs);

export default router;