
import Comment from '../models/comment.model.js';

export const addComment = async (req, res) => {
  res.status(201).json(await Comment.create({ content: req.body.content, post: req.params.postId, user: req.user._id }));
};

export const getComments = async (req, res) => {
  res.json(await Comment.find({ post: req.params.postId }).populate('user', 'name email'));
};

export const updateComment = async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment.user.equals(req.user._id)) return res.sendStatus(403);
  comment.content = req.body.content;
  await comment.save();
  res.json(comment);
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment.user.equals(req.user._id)) return res.sendStatus(403);
  await comment.deleteOne();
  res.json({ message: 'Deleted' });
};
