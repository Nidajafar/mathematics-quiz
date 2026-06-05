import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true, // Do users ka same email nahi ho sakta
    lowercase: true, // Email hamesha small letters mein save hoga
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
  },
  studentClass: {
  type: String,
  enum: ['9th', '10th', '11th', '12th'],
  required: [true, 'Please select your class']
},
  totalPoints: {
    type: Number,
    default: 0, 
  },
  isAdmin: {
    type: Boolean,
    default: false, // Default user admin nahi hoga
  },lastDailyAttempt: {
    type: Date,
    default: null
  },
  dailyStreak: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true // Yeh automatic 'createdAt' aur 'updatedAt' bana dega
});

// Next.js serverless environment mein models bar bar compile hone se bachane ke liye:
export default mongoose.models.User || mongoose.model('User', UserSchema);