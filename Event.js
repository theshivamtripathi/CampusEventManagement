const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ['academic', 'cultural', 'sports', 'tech', 'workshop', 'other'],
    default: 'other',
  },
  date: { type: Date, required: true },
  endDate: { type: Date },
  location: { type: String, required: true },
  venue: { type: String },
  image: { type: String, default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800' },
  organizer: { type: String },
  capacity: { type: Number, default: 100 },
  registeredCount: { type: Number, default: 0 },
  tags: [{ type: String }],
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

eventSchema.virtual('spotsLeft').get(function () {
  return this.capacity - this.registeredCount;
});

eventSchema.virtual('isFull').get(function () {
  return this.registeredCount >= this.capacity;
});

module.exports = mongoose.model('Event', eventSchema);