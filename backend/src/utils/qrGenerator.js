const QRCode = require('qrcode');

/**
 * Generate UPI payment QR code as base64 data URL
 * @param {Object} params - { amount, customerName, billNumber }
 * @returns {Promise<string>} base64 QR image
 */
const generateUPIQRCode = async ({ amount, customerName, billNumber }) => {
  const upiId = process.env.RESTAURANT_UPI_ID || 'vrundavanrestaurant@upi';
  const restaurantName = process.env.RESTAURANT_NAME || 'Vrundavan Pure Veg Family Restaurant';

  const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(restaurantName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(`Bill ${billNumber} - ${customerName}`)}`;

  const qrDataURL = await QRCode.toDataURL(upiString, {
    errorCorrectionLevel: 'H',
    type: 'image/png',
    quality: 0.95,
    margin: 1,
    color: {
      dark: '#1a4a2e',
      light: '#ffffff',
    },
    width: 300,
  });

  return { qrDataURL, upiString };
};

module.exports = { generateUPIQRCode };
