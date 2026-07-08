const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  tableNumber: { type: Number, required: true, unique: true },
  capacity: { type: Number, required: true, default: 4 },
  status: {
    type: String,
    enum: ['available', 'occupied', 'billing-pending'],
    default: 'available',
  },
  currentOrderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', default: null },
  location: { type: String, default: 'Main Hall' },
}, { timestamps: true });

module.exports = mongoose.model('Table', tableSchema);
