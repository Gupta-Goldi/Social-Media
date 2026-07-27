
import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import { createPost, getAllPosts, getPostById, getMyPosts, updatePost, deletePost } from '../controllers/post.controller.js';

const router = express.Router();
router.post('/', auth, createPost);
router.get('/all', auth, getAllPosts);
router.get('/me', auth, getMyPosts);
router.get('/:postId', auth, getPostById);
router.put('/:postId', auth, updatePost);
router.delete('/:postId', auth, deletePost);
export default router;
