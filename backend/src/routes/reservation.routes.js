const express = require('express');
const router = express.Router();
const ReservationRequest = require('../models/ReservationRequest');
const { protect, adminOnly } = require('../middleware/auth');

// Public: customer reservation request submission
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, guests, date, message } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and phone are required.' });
    }

    const reservationRequest = await ReservationRequest.create({
      name,
      email,
      phone,
      guests: guests || '2',
      date,
      message,
    });

    res.status(201).json({ success: true, data: reservationRequest });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin: get all reservation requests
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const requests = await ReservationRequest.find({}).sort({ createdAt: -1 }).limit(500);
    res.json({ success: true, data: requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin: update status of a reservation request
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'confirmed', 'declined'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const request = await ReservationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Reservation request not found.' });
    }

    request.status = status;
    request.read = true;
    await request.save();

    res.json({ success: true, data: request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
