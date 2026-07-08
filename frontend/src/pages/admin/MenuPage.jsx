import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Search, Star, Eye, EyeOff } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Starters', 'South Indian', 'North Indian', 'Chinese', 'Punjabi', 'Beverages', 'Desserts'];

const EMOJI_MAP = {
  'Starters': '🥗', 'South Indian': '🫙', 'North Indian': '🍛',
  'Chinese': '🥢', 'Punjabi': '🌾', 'Beverages': '🥤', 'Desserts': '🍮',
};

export default function AdminMenuPage() {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '', category: 'Starters', price: '', description: '',
    isAvailable: true, isBestseller: false,
  });

  useEffect(() => {
    api.get('/menu')
      .then(res => { setItems(res.data.data || []); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = items;
    if (catFilter !== 'All') result = result.filter(i => i.category === catFilter);
    if (search) result = result.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(result);
  }, [items, catFilter, search]);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', category: 'Starters', price: '', description: '', isAvailable: true, isBestseller: false });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ name: item.name, category: item.category, price: item.price, description: item.description || '', isAvailable: item.isAvailable, isBestseller: item.isBestseller || false });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price) return toast.error('Name and price are required');
    setSaving(true);
    try {
      if (editing) {
        const res = await api.put(`/menu/${editing._id}`, { ...form, price: Number(form.price) });
        setItems(prev => prev.map(i => i._id === editing._id ? res.data.data : i));
        toast.success('Item updated!');
      } else {
        const res = await api.post('/menu', { ...form, price: Number(form.price) });
        setItems(prev => [res.data.data, ...prev]);
        toast.success('Item added!');
      }
      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save item');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!confirm(`Delete "${item.name}"?`)) return;
    try {
      await api.delete(`/menu/${item._id}`);
      setItems(prev => prev.filter(i => i._id !== item._id));
      toast.success('Item deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  const toggleAvailable = async (item) => {
    try {
      const res = await api.put(`/menu/${item._id}`, { isAvailable: !item.isAvailable });
      setItems(prev => prev.map(i => i._id === item._id ? res.data.data : i));
    } catch {
      setItems(prev => prev.map(i => i._id === item._id ? { ...i, isAvailable: !i.isAvailable } : i));
    }
  };

  const handleSeed = async () => {
    if (!confirm('Seed sample menu items? (Only works on empty menu)')) return;
    try {
      const res = await api.post('/menu/seed/items');
      toast.success(res.data.message);
      const menuRes = await api.get('/menu');
      setItems(menuRes.data.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Seed failed');
    }
  };

  const categories = ['All', ...CATEGORIES];

  return (
    <div className="page-enter">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary-700">Menu Management</h1>
          <p className="text-gray-500 text-sm">{filtered.length} items</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSeed} className="btn-outline text-sm py-2.5 px-4">
            🌱 Seed Menu
          </button>
          <button onClick={openAdd} className="btn-primary text-sm py-2.5 px-5">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search menu items..." className="input pl-10 text-sm" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all ${catFilter === cat ? 'bg-primary-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300'}`}
            >
              {cat !== 'All' && EMOJI_MAP[cat]} {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-48 shimmer rounded-2xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-5xl mb-3">🍽️</div>
          <p className="text-gray-500 mb-4">No menu items found</p>
          <button onClick={openAdd} className="btn-primary text-sm">+ Add First Item</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`card overflow-hidden group transition-all ${!item.isAvailable ? 'opacity-60' : ''}`}
              >
                <div className={`h-32 flex items-center justify-center relative bg-gradient-to-br ${
                  item.category === 'Starters' ? 'from-orange-700 to-orange-500' :
                  item.category === 'South Indian' ? 'from-amber-700 to-amber-500' :
                  item.category === 'North Indian' ? 'from-red-700 to-red-500' :
                  item.category === 'Chinese' ? 'from-blue-700 to-blue-500' :
                  item.category === 'Punjabi' ? 'from-yellow-700 to-yellow-500' :
                  item.category === 'Beverages' ? 'from-cyan-700 to-cyan-500' :
                  'from-pink-700 to-pink-500'
                }`}>
                  <span className="text-5xl">{EMOJI_MAP[item.category] || '🍽️'}</span>
                  {item.isBestseller && (
                    <div className="absolute top-2 left-2 bg-gold-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-white" /> Best
                    </div>
                  )}
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                      <span className="text-white text-xs font-bold bg-gray-800 px-3 py-1 rounded-full">Unavailable</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{item.name}</h3>
                    <span className="text-primary-700 font-bold">₹{item.price}</span>
                  </div>
                  <div className="text-xs text-gray-400 mb-2">{item.category}</div>
                  {item.description && <p className="text-gray-500 text-xs line-clamp-2 mb-3">{item.description}</p>}
                  <div className="flex gap-2">
                    <button onClick={() => toggleAvailable(item)} className={`flex-1 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors ${item.isAvailable ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                      {item.isAvailable ? <><Eye className="w-3 h-3" /> Available</> : <><EyeOff className="w-3 h-3" /> Hidden</>}
                    </button>
                    <button onClick={() => openEdit(item)} className="px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(item)} className="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-display font-bold text-primary-700">{editing ? 'Edit Item' : 'Add Menu Item'}</h2>
                <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="label">Item Name *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Paneer Tikka" className="input" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Category *</label>
                    <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input">
                      {CATEGORIES.map(c => <option key={c} value={c}>{EMOJI_MAP[c]} {c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">Price (₹) *</label>
                    <input type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="e.g. 220" className="input" />
                  </div>
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Brief description of the dish..." rows={3} className="input resize-none" />
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isAvailable} onChange={e => setForm({ ...form, isAvailable: e.target.checked })} className="w-4 h-4 accent-primary-700" />
                    <span className="text-sm text-gray-700">Available</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isBestseller} onChange={e => setForm({ ...form, isBestseller: e.target.checked })} className="w-4 h-4 accent-gold-500" />
                    <span className="text-sm text-gray-700">⭐ Bestseller</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium transition-colors">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="flex-1 btn-primary justify-center py-3 disabled:opacity-50">
                  <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Item'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
