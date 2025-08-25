
import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { createStore, listStores, getStoreBySlug } from '../controllers/stores.js';

const router = Router();
router.get('/', listStores);
router.get('/:slug', getStoreBySlug);
router.post('/', requireAuth, requireRole('seller'), createStore);
export default router;
