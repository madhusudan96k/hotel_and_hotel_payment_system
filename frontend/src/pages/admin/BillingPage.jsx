import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Plus, Trash2, Download, Printer, CheckCircle, Search,
  User, Phone, Hash, Calendar, IndianRupee, Receipt,
  X, ShoppingCart, Loader2
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const GST_RATE = 5;

const SAMPLE_MENU = [
  { _id: '1', name: 'Paneer Tikka', category: 'Starters', price: 220 },
  { _id: '2', name: 'Masala Dosa', category: 'South Indian', price: 120 },
  { _id: '3', name: 'Dal Makhani', category: 'North Indian', price: 200 },
  { _id: '4', name: 'Veg Manchurian', category: 'Chinese', price: 180 },
  { _id: '5', name: 'Chole Bhature', category: 'Punjabi', price: 150 },
  { _id: '6', name: 'Mango Lassi', category: 'Beverages', price: 80 },
  { _id: '7', name: 'Gulab Jamun', category: 'Desserts', price: 80 },
  { _id: '8', name: 'Butter Naan', category: 'North Indian', price: 50 },
  { _id: '9', name: 'Fried Rice', category: 'Chinese', price: 160 },
  { _id: '10', name: 'Filter Coffee', category: 'Beverages', price: 60 },
];

export default function BillingPage() {
  const [menuItems, setMenuItems] = useState(SAMPLE_MENU);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ customerName: '', tableNumber: '', mobileNumber: '' });
  const [cartItems, setCartItems] = useState([]);
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [bills, setBills] = useState([]);
  const [billsLoading, setBillsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('create'); // 'create' | 'history'
  const printRef = useRef(null);

  useEffect(() => {
    api.get('/menu?available=true')
      .then(res => { if (res.data.data?.length > 0) setMenuItems(res.data.data); })
      .catch(() => {});
    fetchBills();
  }, []);

  const fetchBills = () => {
    setBillsLoading(true);
    api.get('/bills')
      .then(res => setBills(res.data.data || []))
      .catch(() => setBills([]))
      .finally(() => setBillsLoading(false));
  };

  const filteredMenu = menuItems.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(c => c._id === item._id);
      if (existing) {
        return prev.map(c => c._id === item._id ? { ...c, quantity: c.quantity + 1, subtotal: (c.quantity + 1) * c.price } : c);
      }
      return [...prev, { ...item, quantity: 1, subtotal: item.price }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems(prev => prev.map(c => c._id === id ? { ...c, quantity: qty, subtotal: qty * c.price } : c));
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(c => c._id !== id));

  const subtotal = cartItems.reduce((s, i) => s + i.subtotal, 0);
  const gstAmount = parseFloat(((subtotal * GST_RATE) / 100).toFixed(2));
  const grandTotal = parseFloat((subtotal + gstAmount).toFixed(2));

  const handleCreateBill = async () => {
    if (!form.customerName) return toast.error('Customer name is required');
    if (!form.tableNumber) return toast.error('Table number is required');
    if (cartItems.length === 0) return toast.error('Add at least one item');

    setLoading(true);
    try {
      const payload = {
        customerName: form.customerName,
        tableNumber: Number(form.tableNumber),
        mobileNumber: form.mobileNumber,
        items: cartItems.map(i => ({ menuItemId: i._id, name: i.name, category: i.category, price: i.price, quantity: i.quantity, subtotal: i.subtotal })),
      };
      const res = await api.post('/bills', payload);
      setBill(res.data.data);
      toast.success('Bill created! QR code generated 🎉');
      setActiveTab('create');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create bill');
      // Use demo bill for UI demonstration
      setBill({
        _id: 'demo',
        invoiceNumber: `VRN-${dayjs().format('YYYYMMDD')}-0001`,
        customerName: form.customerName,
        tableNumber: Number(form.tableNumber),
        mobileNumber: form.mobileNumber,
        items: cartItems,
        subtotal,
        gstRate: GST_RATE,
        gstAmount,
        grandTotal,
        paymentStatus: 'pending',
        upiString: `upi://pay?pa=vrundavanrestaurant@upi&pn=Vrundavan%20Pure%20Veg%20Family%20Restaurant&am=${grandTotal}&cu=INR&tn=Bill%20VRN-DEMO-${form.customerName}`,
        createdAt: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentUpdate = async (status) => {
    if (!bill?._id || bill._id === 'demo') {
      setBill((prev) => ({ ...prev, paymentStatus: status }));
      toast.success(`Payment marked as ${status}`);
      return;
    }
    try {
      const res = await api.put(`/bills/${bill._id}/payment`, { paymentStatus: status, paymentMethod: 'upi', transactionId });
      setBill(res.data.data);
      toast.success(`Payment ${status === 'paid' ? 'confirmed ✅' : 'updated'}`);
      fetchBills();
    } catch {
      toast.error('Failed to update payment');
    }
  };

  const handleHistoryPaymentUpdate = async (billId) => {
    if (!billId) return;
    try {
      await api.put(`/bills/${billId}/payment`, { paymentStatus: 'paid', paymentMethod: 'upi', transactionId: '' });
      toast.success('Bill marked paid');
      fetchBills();
      if (bill?._id === billId) setBill((prev) => prev ? { ...prev, paymentStatus: 'paid' } : prev);
    } catch {
      toast.error('Failed to update bill status');
    }
  };

  const handleRemoveBill = async (billId) => {
    if (!confirm('Remove this pending bill?')) return;
    try {
      await api.delete(`/bills/${billId}`);
      toast.success('Bill removed');
      fetchBills();
      if (bill?._id === billId) resetForm();
    } catch {
      toast.error('Failed to remove bill');
    }
  };

  const handleDownloadPDF = async () => {
    if (bill?._id === 'demo') return toast.error('Save bill first (connect to backend)');
    try {
      const res = await api.get(`/bills/${bill._id}/pdf`, { responseType: 'blob' });
      const url = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${bill.invoiceNumber}.pdf`;
      a.click();
      toast.success('PDF downloaded!');
    } catch {
      toast.error('PDF download failed');
    }
  };

  const handlePrint = () => window.print();

  const resetForm = () => {
    setBill(null);
    setForm({ customerName: '', tableNumber: '', mobileNumber: '' });
    setCartItems([]);
    setTransactionId('');
    setPaymentStatus('');
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Billing</h1>
          <p className="text-gray-500 text-sm">Create bills and generate QR payments</p>
        </div>
        <div className="flex gap-2">
          {['create', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); if (tab === 'history') fetchBills(); }}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === tab ? 'bg-primary-700 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}
            >
              {tab === 'create' ? '+ Create Bill' : '📋 History'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'create' ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left: Menu + Form */}
          {!bill ? (
            <>
              {/* Customer Form */}
              <div className="xl:col-span-2 space-y-4">
                <div className="card p-6">
                  <h2 className="font-display font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary-700" /> Customer Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="label">Customer Name *</label>
                      <input value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} placeholder="Enter name" className="input" />
                    </div>
                    <div>
                      <label className="label">Table Number *</label>
                      <input type="number" min="1" value={form.tableNumber} onChange={e => setForm({ ...form, tableNumber: e.target.value })} placeholder="e.g. 5" className="input" />
                    </div>
                    <div>
                      <label className="label">Mobile Number</label>
                      <input value={form.mobileNumber} onChange={e => setForm({ ...form, mobileNumber: e.target.value })} placeholder="+91 98765..." className="input" />
                    </div>
                  </div>
                </div>

                {/* Menu Search & Items */}
                <div className="card p-6">
                  <h2 className="font-display font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-primary-700" /> Select Items
                  </h2>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..." className="input pl-10 text-sm" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto scrollbar-hide">
                    {filteredMenu.map((item) => {
                      const inCart = cartItems.find(c => c._id === item._id);
                      return (
                        <motion.button
                          key={item._id}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => addToCart(item)}
                          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${inCart ? 'border-primary-700 bg-primary-50' : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'}`}
                        >
                          <div>
                            <div className="font-medium text-gray-800 text-sm">{item.name}</div>
                            <div className="text-xs text-gray-500">{item.category}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-primary-700 text-sm">₹{item.price}</span>
                            {inCart && <span className="bg-primary-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{inCart.quantity}</span>}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Cart */}
              <div className="card p-6 flex flex-col">
                <h2 className="font-display font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-primary-700" /> Bill Summary
                </h2>

                {cartItems.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                    <ShoppingCart className="w-10 h-10 text-gray-300 mb-3" />
                    <p className="text-gray-400 text-sm">Add items from menu</p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto space-y-2 mb-4 scrollbar-hide max-h-64">
                    <AnimatePresence>
                      {cartItems.map((item) => (
                        <motion.div
                          key={item._id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="flex items-center gap-2 p-2 rounded-lg bg-gray-50"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-800 text-sm truncate">{item.name}</div>
                            <div className="text-xs text-gray-500">₹{item.price} each</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateQty(item._id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-200 hover:bg-primary-100 text-gray-700 flex items-center justify-center text-xs font-bold transition-colors">−</button>
                            <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                            <button onClick={() => updateQty(item._id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-gray-200 hover:bg-primary-100 text-gray-700 flex items-center justify-center text-xs font-bold transition-colors">+</button>
                          </div>
                          <div className="text-sm font-bold text-primary-700 w-14 text-right">₹{item.subtotal}</div>
                          <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}

                {/* Totals */}
                <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>GST ({GST_RATE}%)</span><span>₹{gstAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-primary-700 pt-2 border-t border-gray-200">
                    <span>Grand Total</span><span>₹{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCreateBill}
                  disabled={loading || cartItems.length === 0}
                  className="btn-gold w-full justify-center mt-4 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</> : <><Receipt className="w-4 h-4" /> Generate Bill & QR</>}
                </button>
              </div>
            </>
          ) : (
            /* Bill Generated View */
            <div className="xl:col-span-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Invoice Preview */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 no-print" ref={printRef}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-bold text-primary-700 text-xl flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" /> Bill Generated!
                    </h2>
                    <span className={`badge-${bill.paymentStatus}`}>
                      {bill.paymentStatus.toUpperCase()}
                    </span>
                  </div>

                  {/* Invoice Header */}
                  <div className="gradient-primary rounded-xl p-4 text-white text-center mb-4">
                    <div className="text-xl font-display font-bold">🌿 VRUNDAVAN</div>
                    <div className="text-white/70 text-xs">Pure Veg Family Restaurant</div>
                    <div className="text-gold-300 text-xs italic mt-1">"Pure Taste, Pure Tradition, Pure Happiness"</div>
                    <div className="mt-2 text-sm font-bold">INVOICE #{bill.invoiceNumber}</div>
                  </div>

                  {/* Customer Info */}
                  <div className="bg-gray-50 rounded-xl p-3 mb-4 grid grid-cols-2 gap-2 text-sm">
                    <div><span className="text-gray-500">Customer:</span> <span className="font-medium">{bill.customerName}</span></div>
                    <div><span className="text-gray-500">Table:</span> <span className="font-medium">T-{bill.tableNumber}</span></div>
                    <div><span className="text-gray-500">Mobile:</span> <span className="font-medium">{bill.mobileNumber || 'N/A'}</span></div>
                    <div><span className="text-gray-500">Date:</span> <span className="font-medium">{dayjs(bill.createdAt).format('DD/MM/YY HH:mm')}</span></div>
                  </div>

                  {/* Items */}
                  <table className="w-full text-xs mb-3">
                    <thead className="bg-primary-700 text-white">
                      <tr>
                        <th className="py-1.5 px-2 text-left rounded-tl-lg">Item</th>
                        <th className="py-1.5 px-2 text-center">Qty</th>
                        <th className="py-1.5 px-2 text-right">Rate</th>
                        <th className="py-1.5 px-2 text-right rounded-tr-lg">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bill.items.map((item, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="py-1.5 px-2">{item.name}</td>
                          <td className="py-1.5 px-2 text-center">{item.quantity}</td>
                          <td className="py-1.5 px-2 text-right">₹{item.price}</td>
                          <td className="py-1.5 px-2 text-right font-medium">₹{item.subtotal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="border-t border-gray-200 pt-2 space-y-1 text-sm">
                    <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{bill.subtotal}</span></div>
                    <div className="flex justify-between text-gray-600"><span>GST ({bill.gstRate}%)</span><span>₹{bill.gstAmount}</span></div>
                    <div className="flex justify-between font-bold text-base text-primary-700 pt-1 border-t border-primary-700">
                      <span>GRAND TOTAL</span><span>₹{bill.grandTotal}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4">
                    <button onClick={handleDownloadPDF} className="btn-primary flex-1 justify-center text-sm py-2.5">
                      <Download className="w-4 h-4" /> PDF
                    </button>
                    <button onClick={handlePrint} className="btn-outline flex-1 justify-center text-sm py-2.5">
                      <Printer className="w-4 h-4" /> Print
                    </button>
                    <button onClick={resetForm} className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

                {/* QR Code Panel */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="card p-6">
                  <h2 className="font-display font-bold text-primary-700 text-xl mb-2 text-center">UPI Payment QR</h2>
                  <p className="text-gray-500 text-sm text-center mb-6">Customer can scan to pay instantly</p>

                  <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-2xl bg-white shadow-xl border-2 border-primary-100">
                      <QRCodeSVG
                        value={bill.upiString || `upi://pay?pa=vrundavanrestaurant@upi&am=${bill.grandTotal}`}
                        size={200}
                        fgColor="#1a4a2e"
                        bgColor="#ffffff"
                        level="H"
                        includeMargin
                      />
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <div className="text-3xl font-display font-bold text-primary-700">₹{bill.grandTotal}</div>
                    <div className="text-gray-500 text-sm mt-1">Scan with PhonePe, Google Pay, Paytm</div>
                    <div className="text-xs text-gray-400 mt-1 font-mono break-all">vrundavanrestaurant@upi</div>
                  </div>

                  {/* Payment Status Update */}
                  {bill.paymentStatus === 'pending' ? (
                    <div className="space-y-3">
                      <div>
                        <label className="label text-xs">Transaction ID (optional)</label>
                        <input
                          value={transactionId}
                          onChange={e => setTransactionId(e.target.value)}
                          placeholder="Enter UTR/Transaction ID"
                          className="input text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handlePaymentUpdate('paid')}
                          className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                        >
                          <CheckCircle className="w-4 h-4" /> Mark Paid
                        </button>
                        <button
                          onClick={() => handlePaymentUpdate('failed')}
                          className="flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 font-semibold py-3 rounded-xl transition-colors text-sm"
                        >
                          <X className="w-4 h-4" /> Failed
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className={`text-center py-4 rounded-xl text-sm font-semibold ${bill.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {bill.paymentStatus === 'paid' ? '✅ Payment Received!' : '❌ Payment Failed'}
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Bill History */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-6">
          <h2 className="font-display font-semibold text-gray-800 mb-4">Payment History</h2>
          {billsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 shimmer rounded-xl" />)}
            </div>
          ) : bills.length === 0 ? (
            <div className="text-center py-12">
              <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400">No bills yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-primary-50">
                  <tr>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold rounded-tl-lg">Invoice</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Customer</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Table</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Mobile</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Amount</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Status</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold">Actions</th>
                    <th className="text-left py-3 px-3 text-primary-700 font-semibold rounded-tr-lg">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill) => (
                    <tr key={bill._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-3 font-mono text-xs text-primary-700 font-semibold">{bill.invoiceNumber}</td>
                      <td className="py-3 px-3 font-medium text-gray-800">{bill.customerName}</td>
                      <td className="py-3 px-3 text-gray-500">T-{bill.tableNumber}</td>
                      <td className="py-3 px-3 text-gray-500">{bill.mobileNumber || '—'}</td>
                      <td className="py-3 px-3 font-bold text-primary-700">₹{bill.grandTotal}</td>
                      <td className="py-3 px-3">
                        <span className={`badge-${bill.paymentStatus}`}>{bill.paymentStatus}</span>
                      </td>
                      <td className="py-3 px-3 space-y-2">
                        {bill.paymentStatus === 'pending' ? (
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => handleHistoryPaymentUpdate(bill._id)}
                              className="btn-primary text-xs py-2 px-3 w-full"
                            >
                              Mark Paid
                            </button>
                            <button
                              onClick={() => handleRemoveBill(bill._id)}
                              className="btn-outline text-xs py-2 px-3 w-full"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-500">—</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-gray-400 text-xs">{dayjs(bill.createdAt).format('DD/MM HH:mm')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
