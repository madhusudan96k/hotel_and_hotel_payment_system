const PDFDocument = require('pdfkit');
const dayjs = require('dayjs');

/**
 * Generate PDF invoice as buffer
 * @param {Object} bill - Bill document
 * @returns {Promise<Buffer>} PDF buffer
 */
const generateInvoicePDF = (bill) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A5', margin: 40 });
    const buffers = [];

    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    const primaryColor = '#1a4a2e';
    const goldColor = '#d4a017';
    const lightGray = '#f5f5f5';

    // Header Background
    doc.rect(0, 0, doc.page.width, 120).fill(primaryColor);

    // Restaurant Name
    doc.fillColor('#ffffff').fontSize(16).font('Helvetica-Bold')
      .text('🌿 VRUNDAVAN', 40, 20, { align: 'center' });
    doc.fontSize(10).font('Helvetica')
      .text('Pure Veg Family Restaurant', 40, 40, { align: 'center' });
    doc.fillColor(goldColor).fontSize(8)
      .text('"Pure Taste, Pure Tradition, Pure Happiness"', 40, 58, { align: 'center' });

    // Invoice title
    doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold')
      .text('TAX INVOICE', 40, 80, { align: 'center' });
    doc.fontSize(8).font('Helvetica')
      .text(`Invoice #: ${bill.invoiceNumber}`, 40, 98, { align: 'center' });

    // Reset color
    doc.fillColor('#333333');

    // Customer & Table Info Box
    const infoY = 135;
    doc.rect(40, infoY, doc.page.width - 80, 75).fill(lightGray).stroke('#dddddd');
    doc.fillColor('#333333').fontSize(9);

    doc.font('Helvetica-Bold').text('Customer:', 50, infoY + 8);
    doc.font('Helvetica').text(bill.customerName, 120, infoY + 8);
    doc.font('Helvetica-Bold').text('Table No:', 50, infoY + 22);
    doc.font('Helvetica').text(String(bill.tableNumber), 120, infoY + 22);
    doc.font('Helvetica-Bold').text('Mobile:', 50, infoY + 36);
    doc.font('Helvetica').text(bill.mobileNumber || 'N/A', 120, infoY + 36);
    doc.font('Helvetica-Bold').text('Date:', 50, infoY + 50);
    doc.font('Helvetica').text(dayjs(bill.createdAt).format('DD/MM/YYYY hh:mm A'), 120, infoY + 50);
    doc.font('Helvetica-Bold').text('Status:', 230, infoY + 50);
    doc.font('Helvetica').fillColor(bill.paymentStatus === 'paid' ? '#16a34a' : '#dc2626')
      .text(bill.paymentStatus.toUpperCase(), 280, infoY + 50);

    // Items Table Header
    const tableY = infoY + 90;
    doc.fillColor(primaryColor).rect(40, tableY, doc.page.width - 80, 20).fill();
    doc.fillColor('#ffffff').fontSize(8).font('Helvetica-Bold');
    doc.text('#', 45, tableY + 6);
    doc.text('Item', 60, tableY + 6);
    doc.text('Qty', 200, tableY + 6, { width: 30, align: 'center' });
    doc.text('Rate', 235, tableY + 6, { width: 50, align: 'right' });
    doc.text('Amount', 290, tableY + 6, { width: 60, align: 'right' });

    // Items
    let rowY = tableY + 20;
    doc.fillColor('#333333').fontSize(8).font('Helvetica');
    bill.items.forEach((item, index) => {
      if (index % 2 === 0) {
        doc.rect(40, rowY, doc.page.width - 80, 18).fill('#f9f9f9');
      }
      doc.fillColor('#333333');
      doc.text(String(index + 1), 45, rowY + 5);
      doc.text(item.name, 60, rowY + 5, { width: 135 });
      doc.text(String(item.quantity), 200, rowY + 5, { width: 30, align: 'center' });
      doc.text(`₹${item.price.toFixed(2)}`, 235, rowY + 5, { width: 50, align: 'right' });
      doc.text(`₹${item.subtotal.toFixed(2)}`, 290, rowY + 5, { width: 60, align: 'right' });
      rowY += 18;
    });

    // Divider
    rowY += 5;
    doc.moveTo(40, rowY).lineTo(doc.page.width - 40, rowY).stroke('#cccccc');
    rowY += 8;

    // Totals
    const totalsX = 230;
    doc.fontSize(9);
    doc.font('Helvetica').fillColor('#555555').text('Subtotal:', totalsX, rowY, { width: 60, align: 'right' });
    doc.text(`₹${bill.subtotal.toFixed(2)}`, totalsX + 65, rowY, { width: 55, align: 'right' });
    rowY += 16;
    doc.text(`GST (${bill.gstRate}%):`, totalsX, rowY, { width: 60, align: 'right' });
    doc.text(`₹${bill.gstAmount.toFixed(2)}`, totalsX + 65, rowY, { width: 55, align: 'right' });
    rowY += 5;
    doc.moveTo(totalsX, rowY).lineTo(doc.page.width - 40, rowY).stroke(goldColor);
    rowY += 8;
    doc.rect(totalsX - 5, rowY - 3, doc.page.width - 40 - totalsX + 5, 22).fill(primaryColor);
    doc.font('Helvetica-Bold').fillColor('#ffffff').fontSize(10);
    doc.text('GRAND TOTAL:', totalsX, rowY + 3, { width: 60, align: 'right' });
    doc.text(`₹${bill.grandTotal.toFixed(2)}`, totalsX + 65, rowY + 3, { width: 55, align: 'right' });
    rowY += 30;

    // QR Code note
    if (bill.paymentStatus === 'pending') {
      doc.fillColor(goldColor).fontSize(8).font('Helvetica-Bold')
        .text('⚡ Scan QR Code to Pay via UPI', 40, rowY, { align: 'center' });
    }
    rowY += 15;

    // Footer
    doc.rect(0, doc.page.height - 40, doc.page.width, 40).fill(primaryColor);
    doc.fillColor('#ffffff').fontSize(7).font('Helvetica')
      .text('Thank you for dining with us! Visit again 🙏', 40, doc.page.height - 28, { align: 'center' });
    doc.text('FSSAI Licensed | Pure Vegetarian | GST Registered', 40, doc.page.height - 15, { align: 'center' });

    doc.end();
  });
};

module.exports = { generateInvoicePDF };
