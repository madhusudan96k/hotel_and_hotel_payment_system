const mongoose = require('mongoose');

const billItemSchema = new mongoose.Schema({
  menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  subtotal: { type: Number, required: true },
});

const billSchema = new mongoose.Schema({
  invoiceNumber: { type: String, unique: true },
  customerName: { type: String, required: true },
  tableNumber: { type: Number, required: true },
  mobileNumber: { type: String, default: '' },
  items: [billItemSchema],
  subtotal: { type: Number, required: true },
  gstRate: { type: Number, default: 5 },
  gstAmount: { type: Number, required: true },
  grandTotal: { type: Number, required: true },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending',
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'upi', 'card', 'other'],
    default: 'upi',
  },
  transactionId: { type: String, default: '' },
  qrCode: { type: String, default: '' },
  upiString: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  paidAt: { type: Date },
}, { timestamps: true });

billSchema.index({ paymentStatus: 1, createdAt: -1 });
billSchema.index({ createdAt: -1 });

// Auto-generate invoice number
billSchema.pre('save', async function (next) {
  if (this.isNew && !this.invoiceNumber) {
    const dayjs = require('dayjs');
    const today = dayjs().format('YYYYMMDD');
    const count = await mongoose.model('Bill').countDocuments();
    this.invoiceNumber = `VRN-${today}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Bill', billSchema);
