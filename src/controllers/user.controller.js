
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const signup = async (req, res) => {
  req.body.password = await bcrypt.hash(req.body.password, 10);
  res.status(201).json(await User.create(req.body));
};

export const signin = async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
    return res.status(400).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  user.tokens.push(token);
  await user.save();
  res.json({ token });
};

export const logout = async (req, res) => {
  req.user.tokens = req.user.tokens.filter(t => t !== req.token);
  await req.user.save();
  res.json({ message: 'Logged out' });
};

export const logoutAll = async (req, res) => {
  req.user.tokens = [];
  await req.user.save();
  res.json({ message: 'Logged out from all devices' });
};
