import { Router } from 'express';
import { toggleFavorite } from '../controllers/favorite.controller';
import { requireLogin } from '../middlewares/auth.middleware';

const router = Router();

// POST /favorites/toggle
router.post('/toggle', requireLogin, toggleFavorite);

export default router;
