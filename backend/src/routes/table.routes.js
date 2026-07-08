const express = require('express');
const router = express.Router();
const Table = require('../models/Table');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/tables
router.get('/', protect, async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 }).populate('currentOrderId');
    res.json({ success: true, data: tables });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tables
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json({ success: true, data: table });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/tables/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!table) return res.status(404).json({ success: false, message: 'Table not found.' });
    res.json({ success: true, data: table });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/tables/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) return res.status(404).json({ success: false, message: 'Table not found.' });
    res.json({ success: true, message: 'Table deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tables/seed
router.post('/seed', protect, adminOnly, async (req, res) => {
  try {
    const count = await Table.countDocuments();
    if (count > 0) return res.json({ success: false, message: 'Tables already seeded.' });
    const tables = Array.from({ length: 12 }, (_, i) => ({
      tableNumber: i + 1,
      capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
      status: 'available',
      location: i < 6 ? 'Main Hall' : 'Garden Area',
    }));
    await Table.insertMany(tables);
    res.json({ success: true, message: '12 tables seeded.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
