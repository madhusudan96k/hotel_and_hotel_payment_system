const mongoose = require('mongoose');

const reservationRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    guests: { type: String, default: '2', trim: true },
    date: { type: String, trim: true },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ['new', 'confirmed', 'declined'],
      default: 'new',
    },
    read: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

reservationRequestSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('ReservationRequest', reservationRequestSchema);
