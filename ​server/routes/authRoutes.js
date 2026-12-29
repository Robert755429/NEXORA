import { Router } from 'express';
import { login, register, me, forgotPassword, logout } from '../controllers/authController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequired } from '../middleware/validate.js';

const router = Router();
router.post('/login', validateRequired(['email', 'password']), login);
router.post('/register', validateRequired(['name', 'email', 'password']), register);
router.post('/forgot-password', validateRequired(['email']), forgotPassword);
router.post('/logout', authMiddleware, logout);
router.get('/me', authMiddleware, me);

export default router;
