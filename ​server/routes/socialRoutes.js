import { Router } from 'express';
import { getPosts, createPost, toggleLike, addComment, toggleFollow } from '../controllers/socialController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/posts', authMiddleware, getPosts);
router.post('/posts', authMiddleware, createPost);
router.post('/posts/:id/like', authMiddleware, toggleLike);
router.post('/posts/:id/comments', authMiddleware, addComment);
router.post('/follow/:userId', authMiddleware, toggleFollow);

export default router;
