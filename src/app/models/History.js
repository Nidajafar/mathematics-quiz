import mongoose from 'mongoose';

const HistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true,
  },
  score: {
    type: Number,
    required: true, 
  },
  gameMode: {
    type: String,
    enum: ['Daily Challenge', 'Infinite Mode'],
    required: true,
  },
  playedAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.models.History || mongoose.model('History', HistorySchema);