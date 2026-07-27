
import Friend from '../models/friend.model.js';

export const toggleFriendship = async (req, res) => {
  res.json(await Friend.create({ sender: req.user._id, receiver: req.params.friendId }));
};

export const getFriends = async (req, res) => {
  res.json(await Friend.find({ sender: req.params.userId, status: 'accepted' }));
};

export const pendingRequests = async (req, res) => {
  res.json(await Friend.find({ receiver: req.user._id, status: 'pending' }));
};

export const respondRequest = async (req, res) => {
  const request = await Friend.findOne({ sender: req.params.friendId, receiver: req.user._id });
  request.status = req.body.status;
  await request.save();
  res.json(request);
};
