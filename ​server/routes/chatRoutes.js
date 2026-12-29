import { Router } from 'express';
import { getRooms, getMessages, sendMessage } from '../controllers/chatController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/rooms', authMiddleware, getRooms);
router.get('/rooms/:roomId/messages', authMiddleware, getMessages);
router.post('/rooms/:roomId/messages', authMiddleware, sendMessage);

export default router;
