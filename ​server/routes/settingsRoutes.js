import { Router } from 'express';
import { updateSettings } from '../controllers/settingsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.put('/', authMiddleware, updateSettings);

export default router;
