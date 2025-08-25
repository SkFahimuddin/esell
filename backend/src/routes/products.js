
import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { createProduct, listProducts } from '../controllers/products.js';

const router = Router();
router.get('/', listProducts);
router.post('/', requireAuth, requireRole('seller'), createProduct);
export default router;
