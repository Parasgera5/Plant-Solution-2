// backend/routes/aiRoutes.js
import express from 'express';
import multer from 'multer';
import { identifyPlant, generateCarePlan, getSmartCrop } from '../controllers/aiController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.use(protect); // Require login for AI tools

router.post('/identify', upload.single('image'), identifyPlant);
router.post('/care-plan', generateCarePlan);
router.post('/smart-crop', getSmartCrop);

export default router;