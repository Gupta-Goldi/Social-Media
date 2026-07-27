
import mongoose from 'mongoose';
export default mongoose.model('Like', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  likeableId: mongoose.Schema.Types.ObjectId,
  onModel: String
}));
