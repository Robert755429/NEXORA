import { Router } from 'express';
import { getAdminOverview, toggleBanUser, deletePostAdmin } from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';

const router = Router();
router.use(authMiddleware, requireRole('owner', 'admin', 'moderator'));
router.get('/overview', getAdminOverview);
router.patch('/users/:userId/ban', toggleBanUser);
router.delete('/posts/:postId', deletePostAdmin);

export default router;
