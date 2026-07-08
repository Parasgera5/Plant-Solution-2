// backend/routes/cropLogRoutes.js
import express from 'express';
import multer from 'multer';
import { diagnoseCrop, getMyCropLogs } from '../controllers/cropLogController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Multer configuration: Store file in memory (RAM) as a Buffer
const storage = multer.memoryStorage();
// Limit file size to 5MB to prevent memory exhaustion
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } 
});

// All routes in this file require the user to be logged in
router.use(protect); 

// Endpoint expects 'multipart/form-data' with a field named 'image'
// Only users with the 'farmer' role can submit new diagnoses
router.post('/diagnose', authorize('farmer'), upload.single('image'), diagnoseCrop);

// Retrieve historical data
router.get('/my-logs', getMyCropLogs);

export default router;