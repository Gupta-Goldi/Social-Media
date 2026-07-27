
import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import { addComment, getComments, updateComment, deleteComment } from '../controllers/comment.controller.js';

const router = express.Router();
router.get('/:postId', auth, getComments);
router.post('/:postId', auth, addComment);
router.put('/:commentId', auth, updateComment);
router.delete('/:commentId', auth, deleteComment);
export default router;
