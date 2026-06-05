import mongoose from 'mongoose';

const HistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // 🔗 Yeh bata raha hai ke yeh ID 'User' collection se talluq rakhti hai
    required: true,
  },
  score: {
    type: Number,
    required: true, // Uss specific game mein kitne points score kiye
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