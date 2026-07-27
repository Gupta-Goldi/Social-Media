
import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import { toggleFriendship, getFriends, pendingRequests, respondRequest } from '../controllers/friend.controller.js';

const router = express.Router();
router.get('/get-friends/:userId', auth, getFriends);
router.get('/get-pending-requests', auth, pendingRequests);
router.post('/toggle-friendship/:friendId', auth, toggleFriendship);
router.post('/response-to-request/:friendId', auth, respondRequest);
export default router;
