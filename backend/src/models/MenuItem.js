const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Starters', 'South Indian', 'North Indian', 'Chinese', 'Punjabi', 'Beverages', 'Desserts'],
  },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, trim: true },
  image: { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  isVeg: { type: Boolean, default: true },
  isBestseller: { type: Boolean, default: false },
}, { timestamps: true });

menuItemSchema.index({ category: 1, isAvailable: 1, name: 1 });

module.exports = mongoose.model('MenuItem', menuItemSchema);
