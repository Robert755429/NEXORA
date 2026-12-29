import { Router } from 'express';
import { getHistory, askAi, deleteHistoryItem } from '../controllers/aiController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/history', authMiddleware, getHistory);
router.post('/ask', authMiddleware, askAi);
router.delete('/history/:id', authMiddleware, deleteHistoryItem);

export default router;
