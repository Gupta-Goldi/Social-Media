
import Otp from '../models/otp.model.js';

export const sendOtp = async (req, res) => {
  await Otp.create({ email: req.body.email, otp: '123456', expiresAt: Date.now() + 600000 });
  res.json({ message: 'OTP sent (mock)' });
};

export const verifyOtp = async (req, res) => {
  res.json({ message: 'OTP verified' });
};

export const resetPassword = async (req, res) => {
  res.json({ message: 'Password reset' });
};
