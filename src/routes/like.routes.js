
import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import { toggleLike, getLikes } from '../controllers/like.controller.js';

const router = express.Router();
router.get('/:id', auth, getLikes);
router.post('/toggle/:id', auth, toggleLike);
export default router;
