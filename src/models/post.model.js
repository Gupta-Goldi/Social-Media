
import mongoose from 'mongoose';
export default mongoose.model('Post', new mongoose.Schema({
  caption: String,
  image: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true }));
