
import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createOrder, myOrders } from '../controllers/orders.js';

const router = Router();
router.post('/', requireAuth, createOrder);
router.get('/me', requireAuth, myOrders);
export default router;
