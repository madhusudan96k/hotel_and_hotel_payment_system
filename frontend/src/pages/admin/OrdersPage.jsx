import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Clock, ChefHat, CheckCircle, X, Trash2, RefreshCw, Search, User, Hash, Loader2, Receipt } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

const STATUS_STEPS = ['pending', 'preparing', 'ready', 'served', 'completed'];

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: Clock },
  preparing: { label: 'Preparing', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: ChefHat },
  ready: { label: 'Ready', color: 'bg-purple-100 text-purple-700 border-purple-200', icon: CheckCircle },
  served: { label: 'Served', color: 'bg-teal-100 text-teal-700 border-teal-200', icon: CheckCircle },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700 border-red-200', icon: X },
};

const DEMO_ORDERS = [
  { _id: '1', customerName: 'Ramesh Patel', tableNumber: 3, status: 'preparing', totalAmount: 450, items: [{ name: 'Dal Makhani', quantity: 2, subtotal: 400 }, { name: 'Butter Naan', quantity: 1, subtotal: 50 }], createdAt: new Date(Date.now() - 600000).toISOString() },
  { _id: '2', customerName: 'Priya Shah', tableNumber: 7, status: 'pending', totalAmount: 300, items: [{ name: 'Paneer Tikka', quantity: 1, subtotal: 220 }, { name: 'Mango Lassi', quantity: 1, subtotal: 80 }], createdAt: new Date(Date.now() - 120000).toISOString() },
  { _id: '3', customerName: 'Vijay Kumar', tableNumber: 1, status: 'ready', totalAmount: 260, items: [{ name: 'Masala Dosa', quantity: 2, subtotal: 240 }, { name: 'Filter Coffee', quantity: 1, subtotal: 60 }], createdAt: new Date(Date.now() - 1800000).toISOString() },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orderForm, setOrderForm] = useState({ customerName: '', tableId: '', tableNumber: '', notes: '' });
  const [showCreatePanel, setShowCreatePanel] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [creatingOrder, setCreatingOrder] = useState(false);

  const fetchMenu = async () => {
    try {
      const res = await api.get('/menu?available=true');
      if (res.data.data) setMenuItems(res.data.data);
    } catch {}
  };

  const fetchTables = async () => {
    try {
      const res = await api.get('/tables');
      if (res.data.data) setTables(res.data.data);
    } catch {}
  };

  const fetchOrders = async () => {
    setRefreshing(true);
    try {
      const res = await api.get('/orders');
      setOrders(res.data.data || []);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchOrders();
    fetchMenu();
    fetchTables();
  }, []);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c._id === item._id);
      if (existing) {
        return prev.map((c) =>
          c._id === item._id ? { ...c, quantity: c.quantity + 1, subtotal: (c.quantity + 1) * c.price } : c
        );
      }
      return [...prev, { ...item, quantity: 1, subtotal: item.price }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems((prev) => prev.map((c) => (c._id === id ? { ...c, quantity: qty, subtotal: qty * c.price } : c)));
  };

  const removeFromCart = (id) => setCartItems((prev) => prev.filter((c) => c._id !== id));

  const filteredMenu = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const availableTables = tables.filter((table) => table.status === 'available');

  const handleTableChange = (tableId) => {
    const selected = tables.find((table) => table._id === tableId);
    setOrderForm((prev) => ({
      ...prev,
      tableId,
      tableNumber: selected?.tableNumber || '',
    }));
  };

  const handleCreateOrder = async () => {
    if (!orderForm.customerName) return toast.error('Customer name is required');
    if (!orderForm.tableId) return toast.error('Select a table for the order');
    if (cartItems.length === 0) return toast.error('Add at least one item');

    setCreatingOrder(true);
    try {
      const payload = {
        customerName: orderForm.customerName,
        tableId: orderForm.tableId,
        tableNumber: orderForm.tableNumber,
        notes: orderForm.notes,
        items: cartItems.map((item) => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          subtotal: item.subtotal,
        })),
      };
      const res = await api.post('/orders', payload);
      setOrders((prev) => [res.data.data, ...prev]);
      toast.success('Order created successfully');
      setCartItems([]);
      setOrderForm({ customerName: '', tableId: '', tableNumber: '', notes: '' });
      setShowCreatePanel(false);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create order');
    } finally {
      setCreatingOrder(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
    } catch {}
    setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    toast.success(`Order ${newStatus}`);
  };

  const handleDelete = async (orderId) => {
    if (!confirm('Delete this order?')) return;
    try { await api.delete(`/orders/${orderId}`); } catch {}
    setOrders(prev => prev.filter(o => o._id !== orderId));
    toast.success('Order deleted');
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const stats = {
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    completed: orders.filter(o => o.status === 'completed').length,
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Order Management</h1>
          <p className="text-gray-500 text-sm">{orders.length} total orders</p>
        </div>
        <button onClick={fetchOrders} disabled={refreshing} className="btn-outline text-sm py-2.5 px-5">
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'bg-yellow-500' },
          { label: 'Preparing', value: stats.preparing, icon: ChefHat, color: 'bg-blue-500' },
          { label: 'Ready', value: stats.ready, icon: CheckCircle, color: 'bg-purple-500' },
          { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'bg-green-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{value}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
        {['all', 'pending', 'preparing', 'ready', 'served', 'completed'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${filter === s ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300'}`}
          >
            {s === 'all' ? `All (${orders.length})` : `${s.charAt(0).toUpperCase() + s.slice(1)} (${orders.filter(o => o.status === s).length})`}
          </button>
        ))}
      </div>

      {/* Create Order Panel */}
      <div className="space-y-4 mb-6">
        <button
          onClick={() => setShowCreatePanel((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-700 text-white text-sm font-semibold hover:bg-primary-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> {showCreatePanel ? 'Hide Order Form' : 'Add New Order'}
        </button>

        {showCreatePanel && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-4">
              <div className="card p-6">
                <h2 className="font-display font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary-700" /> New Order Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Customer Name</label>
                    <input
                      value={orderForm.customerName}
                      onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                      placeholder="Enter customer name"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="label">Table</label>
                    <select
                      value={orderForm.tableId}
                      onChange={(e) => handleTableChange(e.target.value)}
                      className="input"
                    >
                      <option value="">Select table</option>
                      {availableTables.map((table) => (
                        <option key={table._id} value={table._id}>
                          T-{table.tableNumber} - {table.location}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Notes</label>
                    <textarea
                      value={orderForm.notes}
                      onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                      placeholder="Special instructions or requests"
                      className="input min-h-[120px]"
                    />
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-semibold text-gray-800 flex items-center gap-2">
                    <Hash className="w-5 h-5 text-primary-700" /> Select Menu Items
                  </h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search items"
                      className="input pl-10 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto scrollbar-hide">
                  {filteredMenu.length === 0 ? (
                    <div className="text-gray-500 text-sm">No matching menu items</div>
                  ) : (
                    filteredMenu.map((item) => {
                      const inCart = cartItems.find((c) => c._id === item._id);
                      return (
                        <button
                          key={item._id}
                          type="button"
                          onClick={() => addToCart(item)}
                          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${inCart ? 'border-primary-700 bg-primary-50' : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'}`}
                        >
                          <div>
                            <div className="font-medium text-gray-800 text-sm">{item.name}</div>
                            <div className="text-xs text-gray-500">{item.category}</div>
                          </div>
                          <div className="text-sm font-semibold text-primary-700">₹{item.price}</div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            <div className="card p-6 flex flex-col">
              <h2 className="font-display font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-primary-700" /> Cart Preview
              </h2>
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
                  <p className="text-gray-400">Add items to build the order</p>
                </div>
              ) : (
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[420px] scrollbar-hide">
                  {cartItems.map((item) => (
                    <div key={item._id} className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-800 text-sm">{item.name}</div>
                        <div className="text-xs text-gray-500">₹{item.price} × {item.quantity}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item._id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center"
                        >−</button>
                        <span className="w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item._id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center"
                        >+</button>
                      </div>
                      <div className="text-sm font-semibold text-primary-700">₹{item.subtotal}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-200 pt-4 mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600"><span>Items</span><span>{cartItems.length}</span></div>
                <div className="flex justify-between text-gray-600"><span>Total</span><span>₹{cartItems.reduce((sum, item) => sum + item.subtotal, 0)}</span></div>
              </div>

              <button
                onClick={handleCreateOrder}
                disabled={creatingOrder || cartItems.length === 0}
                className="btn-gold w-full justify-center mt-4 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {creatingOrder ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating...</> : <><Plus className="w-4 h-4" /> Create Order</>}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Orders Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-48 shimmer rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <ChefHat className="w-14 h-14 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-lg font-display">No orders found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((order) => {
              const statusConf = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
              const StatusIcon = statusConf.icon;
              const nextStatus = STATUS_STEPS[STATUS_STEPS.indexOf(order.status) + 1];

              return (
                <motion.div
                  key={order._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="card p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-display font-semibold text-gray-800">{order.customerName}</div>
                      <div className="text-gray-500 text-xs">Table {order.tableNumber} • {dayjs(order.createdAt).fromNow?.() || dayjs(order.createdAt).format('HH:mm')}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full border ${statusConf.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConf.label}
                      </span>
                      <button onClick={() => handleDelete(order._id)} className="text-gray-300 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="bg-gray-50 rounded-xl p-3 mb-3 space-y-1">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.name} × {item.quantity}</span>
                        <span className="text-gray-500">₹{item.subtotal}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-primary-700">Total: ₹{order.totalAmount}</span>
                  </div>

                  {/* Kitchen Status Steps */}
                  <div className="flex gap-1 mb-3">
                    {STATUS_STEPS.slice(0, 4).map((step) => (
                      <div
                        key={step}
                        className={`flex-1 h-1.5 rounded-full transition-colors duration-300 ${
                          STATUS_STEPS.indexOf(step) <= STATUS_STEPS.indexOf(order.status)
                            ? 'bg-primary-700'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Actions */}
                  {order.status !== 'completed' && order.status !== 'cancelled' && (
                    <div className="flex gap-2">
                      {nextStatus && (
                        <button
                          onClick={() => handleStatusUpdate(order._id, nextStatus)}
                          className="flex-1 bg-primary-700 hover:bg-primary-800 text-white text-xs font-semibold py-2 rounded-xl transition-colors"
                        >
                          → {nextStatus.charAt(0).toUpperCase() + nextStatus.slice(1)}
                        </button>
                      )}
                      <button
                        onClick={() => handleStatusUpdate(order._id, 'cancelled')}
                        className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
