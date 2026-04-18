import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ['user', 'company'],
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  faceHash: {
    type: String,
    default: null,
    sparse: true,
  },
  referralCode: {
    type: String,
    unique: true,
    sparse: true,
  },
  referredBy: {
    type: String,
    default: null,
  },
}, {
  timestamps: true,
});

export default mongoose.model('User', userSchema);
