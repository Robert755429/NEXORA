import { Router } from 'express';
import authRoutes from './authRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import socialRoutes from './socialRoutes.js';
import chatRoutes from './chatRoutes.js';
import aiRoutes from './aiRoutes.js';
import marketplaceRoutes from './marketplaceRoutes.js';
import adminRoutes from './adminRoutes.js';
import settingsRoutes from './settingsRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/social', socialRoutes);
router.use('/chat', chatRoutes);
router.use('/ai', aiRoutes);
router.use('/marketplace', marketplaceRoutes);
router.use('/admin', adminRoutes);
router.use('/settings', settingsRoutes);

export default router;
