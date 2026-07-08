import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Users, MapPin } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const STATUS_CONFIG = {
  available: { label: 'Available', color: 'bg-green-100 border-green-300 text-green-700', dot: 'bg-green-500', badge: 'badge-available' },
  occupied: { label: 'Occupied', color: 'bg-red-100 border-red-300 text-red-700', dot: 'bg-red-500', badge: 'badge-occupied' },
  'billing-pending': { label: 'Billing Pending', color: 'bg-yellow-100 border-yellow-300 text-yellow-700', dot: 'bg-yellow-500', badge: 'badge-pending' },
};

const DEMO_TABLES = Array.from({ length: 12 }, (_, i) => ({
  _id: String(i + 1),
  tableNumber: i + 1,
  capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
  status: i === 2 ? 'occupied' : i === 5 ? 'billing-pending' : 'available',
  location: i < 6 ? 'Main Hall' : 'Garden Area',
}));

export default function TablesPage() {
  const [tables, setTables] = useState(DEMO_TABLES);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ tableNumber: '', capacity: 4, location: 'Main Hall' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/tables')
      .then(res => { if (res.data.data?.length > 0) setTables(res.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const openAdd = () => { setEditing(null); setForm({ tableNumber: '', capacity: 4, location: 'Main Hall' }); setShowModal(true); };
  const openEdit = (t) => { setEditing(t); setForm({ tableNumber: t.tableNumber, capacity: t.capacity, location: t.location }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.tableNumber) return toast.error('Table number is required');
    setSaving(true);
    try {
      if (editing) {
        const res = await api.put(`/tables/${editing._id}`, form);
        setTables(prev => prev.map(t => t._id === editing._id ? res.data.data : t));
      } else {
        const res = await api.post('/tables', form);
        setTables(prev => [...prev, res.data.data]);
      }
      setShowModal(false);
      toast.success(editing ? 'Table updated!' : 'Table added!');
    } catch {
      // Demo mode
      if (editing) {
        setTables(prev => prev.map(t => t._id === editing._id ? { ...t, ...form } : t));
      } else {
        setTables(prev => [...prev, { _id: Date.now().toString(), ...form, status: 'available' }]);
      }
      setShowModal(false);
      toast.success(editing ? 'Table updated!' : 'Table added!');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (table) => {
    if (!confirm(`Delete Table ${table.tableNumber}?`)) return;
    try {
      await api.delete(`/tables/${table._id}`);
    } catch {}
    setTables(prev => prev.filter(t => t._id !== table._id));
    toast.success('Table removed');
  };

  const handleStatusChange = async (table, status) => {
    try {
      await api.put(`/tables/${table._id}`, { status });
    } catch {}
    setTables(prev => prev.map(t => t._id === table._id ? { ...t, status } : t));
  };

  const stats = {
    total: tables.length,
    available: tables.filter(t => t.status === 'available').length,
    occupied: tables.filter(t => t.status === 'occupied').length,
    pending: tables.filter(t => t.status === 'billing-pending').length,
  };

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Table Management</h1>
          <p className="text-gray-500 text-sm">{stats.total} tables • {stats.available} available</p>
        </div>
        <button onClick={openAdd} className="btn-primary text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" /> Add Table
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tables', value: stats.total, color: 'bg-blue-500' },
          { label: 'Available', value: stats.available, color: 'bg-green-500' },
          { label: 'Occupied', value: stats.occupied, color: 'bg-red-500' },
          { label: 'Billing Pending', value: stats.pending, color: 'bg-yellow-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center text-white font-bold text-lg`}>{value}</div>
            <div className="text-sm text-gray-600">{label}</div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {Object.entries(STATUS_CONFIG).map(([key, { label, dot }]) => (
          <div key={key} className="flex items-center gap-2 text-sm text-gray-600">
            <div className={`w-3 h-3 rounded-full ${dot}`} />
            {label}
          </div>
        ))}
      </div>

      {/* Tables Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => <div key={i} className="h-32 shimmer rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <AnimatePresence>
            {tables.map((table) => {
              const config = STATUS_CONFIG[table.status] || STATUS_CONFIG.available;
              return (
                <motion.div
                  key={table._id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border-2 p-4 cursor-pointer transition-all duration-200 ${config.color} relative group`}
                >
                  {/* Status dot */}
                  <div className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full ${config.dot} animate-pulse`} />

                  <div className="text-2xl font-display font-bold mb-1">{table.tableNumber}</div>
                  <div className="text-xs font-medium mb-2">{config.label}</div>

                  <div className="flex items-center gap-1 text-xs opacity-70 mb-1">
                    <Users className="w-3 h-3" /> {table.capacity} seats
                  </div>
                  <div className="flex items-center gap-1 text-xs opacity-70 mb-3">
                    <MapPin className="w-3 h-3" /> {table.location}
                  </div>

                  {/* Status changer */}
                  <select
                    value={table.status}
                    onChange={e => handleStatusChange(table, e.target.value)}
                    className="w-full text-xs rounded-lg border border-current/30 bg-white/50 px-1 py-1 mb-2 cursor-pointer"
                    onClick={e => e.stopPropagation()}
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="billing-pending">Billing Pending</option>
                  </select>

                  {/* Actions */}
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(table)} className="flex-1 py-1 rounded-lg bg-white/60 hover:bg-white/90 transition-colors flex items-center justify-center">
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button onClick={() => handleDelete(table)} className="flex-1 py-1 rounded-lg bg-white/60 hover:bg-red-200 transition-colors flex items-center justify-center">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-display font-bold text-primary-700">{editing ? 'Edit Table' : 'Add New Table'}</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="label">Table Number *</label>
                  <input type="number" min="1" value={form.tableNumber} onChange={e => setForm({ ...form, tableNumber: Number(e.target.value) })} placeholder="e.g. 13" className="input" />
                </div>
                <div>
                  <label className="label">Seating Capacity</label>
                  <select value={form.capacity} onChange={e => setForm({ ...form, capacity: Number(e.target.value) })} className="input">
                    {[2, 4, 6, 8, 10, 12].map(n => <option key={n} value={n}>{n} persons</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Location</label>
                  <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Main Hall, Garden" className="input" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors font-medium">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 btn-primary justify-center py-3 disabled:opacity-50">
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Table'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
