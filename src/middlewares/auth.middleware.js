
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export default async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user.tokens.includes(token)) throw new Error();
    req.user = user;
    req.token = token;
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorized' });
  }
};
