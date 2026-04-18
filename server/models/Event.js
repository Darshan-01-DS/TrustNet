import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  organizer: {
    type: String,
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
  date: {
    type: Date,
    required: true,
  },
  image: {
    type: String,
    default: null,
  },
  maxAttendees: {
    type: Number,
    default: 100,
  },
  constraints: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['upcoming', 'live', 'past', 'draft'],
    default: 'upcoming',
  },
  attendees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
}, {
  timestamps: true,
});

eventSchema.index({ companyId: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ date: 1 });

export default mongoose.model('Event', eventSchema);
