
import Post from '../models/post.model.js';

export const createPost = async (req, res) => {
  res.status(201).json(await Post.create({ ...req.body, user: req.user._id }));
};

export const getAllPosts = async (req, res) => {
  res.json(await Post.find().populate('user', 'name email'));
};

export const getPostById = async (req, res) => {
  res.json(await Post.findById(req.params.postId).populate('user', 'name email'));
};

export const getMyPosts = async (req, res) => {
  res.json(await Post.find({ user: req.user._id }));
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post.user.equals(req.user._id)) return res.sendStatus(403);
  Object.assign(post, req.body);
  await post.save();
  res.json(post);
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post.user.equals(req.user._id)) return res.sendStatus(403);
  await post.deleteOne();
  res.json({ message: 'Deleted' });
};

export const getPostsByUser = async (req, res) => {
  const posts = await Post.find({ user: req.params.userId })
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(posts);
};

