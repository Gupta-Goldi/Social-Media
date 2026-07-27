
import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import { signup, signin, logout, logoutAll } from '../controllers/user.controller.js';

const router = express.Router();
router.post('/signup', signup);
router.post('/signin', signin);
router.post('/logout', auth, logout);
router.post('/logout-all-devices', auth, logoutAll);
export default router;
