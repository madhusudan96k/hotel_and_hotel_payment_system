const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

const normalizeName = (name) => (name || 'Walk-in Customer').trim() || 'Walk-in Customer';

// GET /api/customers - Admin customer view from bills and orders
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const [bills, orders] = await Promise.all([
      Bill.find({}).sort({ createdAt: -1 }).limit(500),
      Order.find({}).sort({ createdAt: -1 }).limit(500),
    ]);

    const customers = new Map();

    const ensureCustomer = (name, mobileNumber = '') => {
      const customerName = normalizeName(name);
      const key = `${customerName.toLowerCase()}|${mobileNumber || ''}`;
      if (!customers.has(key)) {
        customers.set(key, {
          id: key,
          name: customerName,
          mobileNumber: mobileNumber || '',
          visits: 0,
          orders: 0,
          bills: 0,
          totalSpent: 0,
          pendingAmount: 0,
          lastVisit: null,
          lastTable: null,
          latestStatus: '',
        });
      }
      return customers.get(key);
    };

    bills.forEach((bill) => {
      const customer = ensureCustomer(bill.customerName, bill.mobileNumber);
      customer.visits += 1;
      customer.bills += 1;
      customer.totalSpent += bill.paymentStatus === 'paid' ? bill.grandTotal : 0;
      customer.pendingAmount += bill.paymentStatus === 'pending' ? bill.grandTotal : 0;
      customer.lastTable = bill.tableNumber || customer.lastTable;
      customer.latestStatus = bill.paymentStatus || customer.latestStatus;
      if (!customer.lastVisit || bill.createdAt > customer.lastVisit) customer.lastVisit = bill.createdAt;
    });

    orders.forEach((order) => {
      const customer = ensureCustomer(order.customerName);
      customer.visits += customer.bills ? 0 : 1;
      customer.orders += 1;
      customer.lastTable = order.tableNumber || customer.lastTable;
      customer.latestStatus = order.status || customer.latestStatus;
      if (!customer.lastVisit || order.createdAt > customer.lastVisit) customer.lastVisit = order.createdAt;
    });

    const data = Array.from(customers.values()).sort((a, b) => {
      const aDate = a.lastVisit ? new Date(a.lastVisit).getTime() : 0;
      const bDate = b.lastVisit ? new Date(b.lastVisit).getTime() : 0;
      return bDate - aDate;
    });

    res.json({
      success: true,
      data,
      summary: {
        totalCustomers: data.length,
        totalVisits: data.reduce((sum, customer) => sum + customer.visits, 0),
        totalRevenue: data.reduce((sum, customer) => sum + customer.totalSpent, 0),
        pendingAmount: data.reduce((sum, customer) => sum + customer.pendingAmount, 0),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
