const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const Payment = require('../models/Payment');
const dayjs = require('dayjs');
const { protect } = require('../middleware/auth');

// GET /api/reports/dashboard - Dashboard stats
router.get('/dashboard', protect, async (req, res) => {
  try {
    const today = dayjs().startOf('day').toDate();
    const todayEnd = dayjs().endOf('day').toDate();

    const [todayBills, totalBills, paidBills, pendingBills, totalRevenue, todayRevenue] = await Promise.all([
      Bill.countDocuments({ createdAt: { $gte: today, $lte: todayEnd } }),
      Bill.countDocuments(),
      Bill.countDocuments({ paymentStatus: 'paid' }),
      Bill.countDocuments({ paymentStatus: 'pending' }),
      Bill.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$grandTotal' } } }]),
      Bill.aggregate([
        { $match: { paymentStatus: 'paid', createdAt: { $gte: today, $lte: todayEnd } } },
        { $group: { _id: null, total: { $sum: '$grandTotal' } } }
      ]),
    ]);

    res.json({
      success: true,
      data: {
        todayBills,
        totalBills,
        paidBills,
        pendingBills,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayRevenue: todayRevenue[0]?.total || 0,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/daily - Last 7 days
router.get('/daily', protect, async (req, res) => {
  try {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = dayjs().subtract(i, 'day');
      days.push({
        start: date.startOf('day').toDate(),
        end: date.endOf('day').toDate(),
        label: date.format('DD MMM'),
      });
    }

    const results = await Promise.all(
      days.map(async ({ start, end, label }) => {
        const agg = await Bill.aggregate([
          { $match: { paymentStatus: 'paid', createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: null, revenue: { $sum: '$grandTotal' }, count: { $sum: 1 } } },
        ]);
        return { date: label, revenue: agg[0]?.revenue || 0, orders: agg[0]?.count || 0 };
      })
    );
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/weekly - Last 4 weeks
router.get('/weekly', protect, async (req, res) => {
  try {
    const weeks = [];
    for (let i = 3; i >= 0; i--) {
      const week = dayjs().subtract(i, 'week');
      weeks.push({
        start: week.startOf('week').toDate(),
        end: week.endOf('week').toDate(),
        label: `Week ${4 - i}`,
      });
    }
    const results = await Promise.all(
      weeks.map(async ({ start, end, label }) => {
        const agg = await Bill.aggregate([
          { $match: { paymentStatus: 'paid', createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: null, revenue: { $sum: '$grandTotal' }, count: { $sum: 1 } } },
        ]);
        return { week: label, revenue: agg[0]?.revenue || 0, orders: agg[0]?.count || 0 };
      })
    );
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/monthly - Last 6 months
router.get('/monthly', protect, async (req, res) => {
  try {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const month = dayjs().subtract(i, 'month');
      months.push({
        start: month.startOf('month').toDate(),
        end: month.endOf('month').toDate(),
        label: month.format('MMM YYYY'),
      });
    }
    const results = await Promise.all(
      months.map(async ({ start, end, label }) => {
        const agg = await Bill.aggregate([
          { $match: { paymentStatus: 'paid', createdAt: { $gte: start, $lte: end } } },
          { $group: { _id: null, revenue: { $sum: '$grandTotal' }, count: { $sum: 1 } } },
        ]);
        return { month: label, revenue: agg[0]?.revenue || 0, orders: agg[0]?.count || 0 };
      })
    );
    res.json({ success: true, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/payments - Payment history
router.get('/payments', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const payments = await Payment.find()
      .populate('billId', 'invoiceNumber')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Payment.countDocuments();
    res.json({ success: true, data: payments, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
