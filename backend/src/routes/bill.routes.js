const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const Payment = require('../models/Payment');
const Table = require('../models/Table');
const { protect, adminOnly } = require('../middleware/auth');
const { generateUPIQRCode } = require('../utils/qrGenerator');
const { generateInvoicePDF } = require('../utils/pdfGenerator');

// GET /api/bills
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { paymentStatus: status } : {};
    const bills = await Bill.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Bill.countDocuments(filter);
    res.json({ success: true, data: bills, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/bills/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found.' });
    res.json({ success: true, data: bill });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/bills - Create bill and generate QR
router.post('/', protect, async (req, res) => {
  try {
    const { customerName, tableNumber, mobileNumber, items } = req.body;
    const gstRate = Number(process.env.GST_RATE) || 5;
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const gstAmount = parseFloat(((subtotal * gstRate) / 100).toFixed(2));
    const grandTotal = parseFloat((subtotal + gstAmount).toFixed(2));

    // Create bill first to get invoice number
    const bill = await Bill.create({
      customerName, tableNumber, mobileNumber: mobileNumber || '',
      items, subtotal, gstRate, gstAmount, grandTotal,
      createdBy: req.user._id,
    });

    // Generate QR
    const { qrDataURL, upiString } = await generateUPIQRCode({
      amount: grandTotal,
      customerName,
      billNumber: bill.invoiceNumber,
    });

    bill.qrCode = qrDataURL;
    bill.upiString = upiString;
    await bill.save();

    // Update table status to billing-pending
    await Table.findOneAndUpdate({ tableNumber }, { status: 'billing-pending' });

    res.status(201).json({ success: true, data: bill });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/bills/:id/payment - Update payment status
router.put('/:id/payment', protect, async (req, res) => {
  try {
    const { paymentStatus, paymentMethod, transactionId } = req.body;
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found.' });

    bill.paymentStatus = paymentStatus;
    if (paymentMethod) bill.paymentMethod = paymentMethod;
    if (transactionId) bill.transactionId = transactionId;
    if (paymentStatus === 'paid') bill.paidAt = new Date();
    await bill.save();

    // Create payment record if paid
    if (paymentStatus === 'paid') {
      await Payment.create({
        billId: bill._id,
        invoiceNumber: bill.invoiceNumber,
        amount: bill.grandTotal,
        transactionId: transactionId || '',
        method: paymentMethod || 'upi',
        status: 'completed',
        customerName: bill.customerName,
        mobileNumber: bill.mobileNumber,
        processedBy: req.user._id,
      });
      // Free the table
      await Table.findOneAndUpdate({ tableNumber: bill.tableNumber }, { status: 'available', currentOrderId: null });
    }

    res.json({ success: true, data: bill });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET /api/bills/:id/pdf - Download PDF
router.get('/:id/pdf', protect, async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found.' });

    const pdfBuffer = await generateInvoicePDF(bill);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${bill.invoiceNumber}.pdf"`,
      'Content-Length': pdfBuffer.length,
    });
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/bills/:id - Admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ success: false, message: 'Bill not found.' });
    res.json({ success: true, message: 'Bill deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
