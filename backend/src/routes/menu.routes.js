const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/menu - Public
router.get('/', async (req, res) => {
  try {
    const { category, search, available } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (available === 'true') filter.isAvailable = true;
    if (search) filter.name = { $regex: search, $options: 'i' };
    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    res.json({ success: true, data: items, count: items.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/menu/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/menu - Admin only
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/menu/:id - Admin only
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/menu/:id - Admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    res.json({ success: true, message: 'Menu item deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/menu/seed - Seed sample menu
router.post('/seed/items', protect, adminOnly, async (req, res) => {
  try {
    const count = await MenuItem.countDocuments();
    if (count > 0) return res.json({ success: false, message: 'Menu already seeded.' });
    const sampleMenu = [
      // Starters
      { name: 'Paneer Tikka', category: 'Starters', price: 220, description: 'Marinated cottage cheese grilled to perfection with spices', isBestseller: true },
      { name: 'Veg Spring Rolls', category: 'Starters', price: 150, description: 'Crispy rolls stuffed with fresh vegetables' },
      { name: 'Hara Bhara Kebab', category: 'Starters', price: 180, description: 'Green spinach and peas patties' },
      { name: 'Stuffed Mushrooms', category: 'Starters', price: 200, description: 'Mushrooms stuffed with cheese and herbs' },
      // South Indian
      { name: 'Masala Dosa', category: 'South Indian', price: 120, description: 'Crispy dosa with potato masala and chutneys', isBestseller: true },
      { name: 'Idli Sambar', category: 'South Indian', price: 90, description: 'Steamed rice cakes with sambar and chutneys' },
      { name: 'Uttapam', category: 'South Indian', price: 110, description: 'Thick pancake with vegetable toppings' },
      { name: 'Medu Vada', category: 'South Indian', price: 80, description: 'Crispy lentil fritters with sambar' },
      // North Indian
      { name: 'Dal Makhani', category: 'North Indian', price: 200, description: 'Slow-cooked black lentils with cream', isBestseller: true },
      { name: 'Paneer Butter Masala', category: 'North Indian', price: 250, description: 'Cottage cheese in rich tomato gravy' },
      { name: 'Shahi Paneer', category: 'North Indian', price: 260, description: 'Royal cottage cheese in creamy gravy' },
      { name: 'Jeera Rice', category: 'North Indian', price: 120, description: 'Fragrant cumin rice' },
      { name: 'Butter Naan', category: 'North Indian', price: 50, description: 'Soft bread baked in tandoor' },
      // Chinese
      { name: 'Veg Manchurian', category: 'Chinese', price: 180, description: 'Crispy vegetable balls in manchurian sauce', isBestseller: true },
      { name: 'Fried Rice', category: 'Chinese', price: 160, description: 'Wok-tossed rice with vegetables' },
      { name: 'Chilli Paneer', category: 'Chinese', price: 200, description: 'Spicy cottage cheese with peppers' },
      { name: 'Hakka Noodles', category: 'Chinese', price: 160, description: 'Stir-fried noodles with vegetables' },
      // Punjabi
      { name: 'Chole Bhature', category: 'Punjabi', price: 150, description: 'Spiced chickpeas with fluffy fried bread', isBestseller: true },
      { name: 'Rajma Chawal', category: 'Punjabi', price: 140, description: 'Kidney beans curry with rice' },
      { name: 'Sarson Da Saag', category: 'Punjabi', price: 180, description: 'Mustard greens with makki roti (seasonal)' },
      // Beverages
      { name: 'Fresh Lime Soda', category: 'Beverages', price: 60, description: 'Refreshing lemon soda' },
      { name: 'Mango Lassi', category: 'Beverages', price: 80, description: 'Chilled mango yogurt drink', isBestseller: true },
      { name: 'Masala Chaas', category: 'Beverages', price: 50, description: 'Spiced buttermilk' },
      { name: 'Filter Coffee', category: 'Beverages', price: 60, description: 'South Indian filter coffee' },
      { name: 'Fresh Juice', category: 'Beverages', price: 90, description: 'Seasonal fresh fruit juice' },
      // Desserts
      { name: 'Gulab Jamun', category: 'Desserts', price: 80, description: 'Soft milk dumplings in rose syrup', isBestseller: true },
      { name: 'Rasmalai', category: 'Desserts', price: 100, description: 'Soft cheese patties in saffron milk' },
      { name: 'Kheer', category: 'Desserts', price: 90, description: 'Rice pudding with cardamom and nuts' },
      { name: 'Gajar Halwa', category: 'Desserts', price: 100, description: 'Carrot pudding with ghee and dry fruits' },
    ];
    await MenuItem.insertMany(sampleMenu);
    res.json({ success: true, message: `${sampleMenu.length} menu items seeded.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
