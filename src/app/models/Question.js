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
    required: true, // Jo in options mein se sahi jawab hoga
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'], // Sirf in teeno mein se aik ho sakta hai
    default: 'Medium',
  },
  points: {
    type: Number,
    required: true, // Easy ke 10, Medium ke 20, Hard ke 30
  }
}, {
  timestamps: true
});

export default mongoose.models.Question || mongoose.model('Question', QuestionSchema);