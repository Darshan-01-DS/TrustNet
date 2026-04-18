import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  requirements: {
    type: String,
    default: '',
  },
  salary: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    default: '',
  },
  minExperience: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

jobSchema.index({ companyId: 1 });
jobSchema.index({ isActive: 1 });

export default mongoose.model('Job', jobSchema);
