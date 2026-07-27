
import mongoose from 'mongoose';
export default mongoose.model('Otp', new mongoose.Schema({
  email: String,
  otp: String,
  expiresAt: Date,
  verified: Boolean
}));
