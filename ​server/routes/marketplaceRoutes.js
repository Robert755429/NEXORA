import { Router } from 'express';
import { getProducts, getProductById, toggleFavorite } from '../controllers/marketplaceController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/products', authMiddleware, getProducts);
router.get('/products/:id', authMiddleware, getProductById);
router.post('/products/:id/favorite', authMiddleware, toggleFavorite);

export default router;
