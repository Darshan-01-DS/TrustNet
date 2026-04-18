import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: null,
  },
  sponsored: {
    type: Boolean,
    default: false,
  },
  budget: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
  likes: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

postSchema.index({ companyId: 1 });
postSchema.index({ sponsored: -1, createdAt: -1 });

export default mongoose.model('Post', postSchema);
