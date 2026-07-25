const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  billId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  invoiceNumber: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionId: { type: String, default: '' },
  method: {
    type: String,
    enum: ['cash', 'upi', 'card', 'other'],
    default: 'upi',
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending',
  },
  customerName: { type: String },
  mobileNumber: { type: String },
  processedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

paymentSchema.index({ createdAt: -1 });
paymentSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Payment', paymentSchema);
