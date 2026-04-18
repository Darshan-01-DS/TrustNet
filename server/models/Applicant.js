import mongoose from 'mongoose';

const applicantSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  resume: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

applicantSchema.index({ jobId: 1, userId: 1 }, { unique: true });
applicantSchema.index({ jobId: 1 });

export default mongoose.model('Applicant', applicantSchema);
