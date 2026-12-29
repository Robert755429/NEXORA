import { Router } from 'express';
import { getDashboardOverview } from '../controllers/dashboardController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', authMiddleware, getDashboardOverview);

export default router;
