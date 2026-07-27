
import Like from '../models/like.model.js';

export const toggleLike = async (req, res) => {
  const existing = await Like.findOne({ user: req.user._id, likeableId: req.params.id });
  if (existing) {
    await existing.deleteOne();
    return res.json({ liked: false });
  }
  await Like.create({ user: req.user._id, likeableId: req.params.id, onModel: req.body.onModel });
  res.json({ liked: true });
};

export const getLikes = async (req, res) => {
  res.json(await Like.find({ likeableId: req.params.id }).populate('user', 'name email'));
};