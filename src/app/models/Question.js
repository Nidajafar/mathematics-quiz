import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true, // e.g., "Find x: 2x + 5 = 15"
  },
  options: {
    type: [String], // Array of strings, isme 4 options honge
    required: true,
  },
  correctAnswer: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'], 
    default: 'Medium',
  },
  points: {
    type: Number,
    required: true, // Easy 10, Medium 20, Hard  30
  }
}, {
  timestamps: true
});

export default mongoose.models.Question || mongoose.model('Question', QuestionSchema);