// backend/routes/advisoryRoutes.js
import express from 'express';
import { createAdvisory, getActiveAdvisories } from '../controllers/advisoryController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All advisory routes require authentication
router.use(protect);

// Only specific roles can POST a new alert to prevent spam/misinformation
router.post('/', authorize('expert', 'admin'), createAdvisory);

// Any authenticated user (including farmers) can GET their relevant alerts
router.get('/', getActiveAdvisories);

export default router;