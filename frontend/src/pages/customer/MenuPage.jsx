import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Leaf, Filter } from 'lucide-react';
import api from '../../services/api';

const categories = ['All', 'Starters', 'South Indian', 'North Indian', 'Chinese', 'Punjabi', 'Beverages', 'Desserts'];

const categoryMeta = {
  'All':         { emoji: '🍽️', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=70&auto=format&fit=crop' },
  'Starters':    { emoji: '🥗', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=70&auto=format&fit=crop' },
  'South Indian':{ emoji: '🫙', img: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=200&q=70&auto=format&fit=crop' },
  'North Indian':{ emoji: '🍛', img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=200&q=70&auto=format&fit=crop' },
  'Chinese':     { emoji: '🥢', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&q=70&auto=format&fit=crop' },
  'Punjabi':     { emoji: '🌾', img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200&q=70&auto=format&fit=crop' },
  'Beverages':   { emoji: '🥤', img: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=200&q=70&auto=format&fit=crop' },
  'Desserts':    { emoji: '🍮', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&q=70&auto=format&fit=crop' },
};

// Category hero images
const categoryHeroes = {
  'All':         'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80&auto=format&fit=crop',
  'Starters':    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=80&auto=format&fit=crop',
  'South Indian':'https://images.unsplash.com/photo-1567337710282-00832b415979?w=1200&q=80&auto=format&fit=crop',
  'North Indian':'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=1200&q=80&auto=format&fit=crop',
  'Chinese':     'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1200&q=80&auto=format&fit=crop',
  'Punjabi':     'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1200&q=80&auto=format&fit=crop',
  'Beverages':   'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=1200&q=80&auto=format&fit=crop',
  'Desserts':    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&q=80&auto=format&fit=crop',
};

// Item-level images per category
const itemImages = {
  'Starters':    [
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=75&auto=format&fit=crop',
  ],
  'South Indian':[
    'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=75&auto=format&fit=crop',
  ],
  'North Indian':[
    'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=75&auto=format&fit=crop',
  ],
  'Chinese':     [
    'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1569562211093-4ed0d0758359?w=400&q=75&auto=format&fit=crop',
  ],
  'Punjabi':     [
    'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=75&auto=format&fit=crop',
  ],
  'Beverages':   [
    'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=400&q=75&auto=format&fit=crop',
  ],
  'Desserts':    [
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400&q=75&auto=format&fit=crop',
  ],
};

const catCounters = {};
function getItemImage(category) {
  const arr = itemImages[category] || itemImages['North Indian'];
  catCounters[category] = (catCounters[category] || 0);
  const img = arr[catCounters[category] % arr.length];
  catCounters[category]++;
  return img;
}

const fallbackItems = [
  { _id: '1', name: 'Paneer Tikka', category: 'Starters', price: 220, description: 'Marinated cottage cheese grilled to perfection', isBestseller: true, isAvailable: true },
  { _id: '2', name: 'Veg Spring Rolls', category: 'Starters', price: 150, description: 'Crispy rolls stuffed with fresh vegetables', isBestseller: false, isAvailable: true },
  { _id: '3', name: 'Masala Dosa', category: 'South Indian', price: 120, description: 'Crispy dosa with potato masala', isBestseller: true, isAvailable: true },
  { _id: '4', name: 'Idli Sambar', category: 'South Indian', price: 90, description: 'Steamed rice cakes with sambar', isBestseller: false, isAvailable: true },
  { _id: '5', name: 'Dal Makhani', category: 'North Indian', price: 200, description: 'Slow-cooked black lentils with cream', isBestseller: true, isAvailable: true },
  { _id: '6', name: 'Paneer Butter Masala', category: 'North Indian', price: 250, description: 'Cottage cheese in rich tomato gravy', isBestseller: false, isAvailable: true },
  { _id: '7', name: 'Butter Naan', category: 'North Indian', price: 50, description: 'Soft bread baked in tandoor', isBestseller: false, isAvailable: true },
  { _id: '8', name: 'Veg Manchurian', category: 'Chinese', price: 180, description: 'Crispy balls in manchurian sauce', isBestseller: true, isAvailable: true },
  { _id: '9', name: 'Fried Rice', category: 'Chinese', price: 160, description: 'Wok-tossed rice with vegetables', isBestseller: false, isAvailable: true },
  { _id: '10', name: 'Chole Bhature', category: 'Punjabi', price: 150, description: 'Spiced chickpeas with fluffy bread', isBestseller: true, isAvailable: true },
  { _id: '11', name: 'Mango Lassi', category: 'Beverages', price: 80, description: 'Chilled mango yogurt drink', isBestseller: true, isAvailable: true },
  { _id: '12', name: 'Filter Coffee', category: 'Beverages', price: 60, description: 'South Indian filter coffee', isBestseller: false, isAvailable: true },
  { _id: '13', name: 'Gulab Jamun', category: 'Desserts', price: 80, description: 'Soft milk dumplings in rose syrup', isBestseller: true, isAvailable: true },
  { _id: '14', name: 'Rasmalai', category: 'Desserts', price: 100, description: 'Soft cheese patties in saffron milk', isBestseller: false, isAvailable: true },
  { _id: '15', name: 'Veg Cheese Garlic Bread', category: 'Starters', price: 180, description: 'Toasted garlic bread topped with melted cheese and herbs', isBestseller: true, isAvailable: true },
  { _id: '16', name: 'Mushroom 65', category: 'Starters', price: 190, description: 'Crunchy mushrooms tossed in a spicy masala', isBestseller: false, isAvailable: true },
  { _id: '17', name: 'Veg Biryani', category: 'North Indian', price: 240, description: 'Aromatic basmati rice with mixed vegetables and spices', isBestseller: true, isAvailable: true },
  { _id: '18', name: 'Paneer Tawa Masala', category: 'North Indian', price: 260, description: 'Paneer cubes cooked in onion tomato masala on a tawa', isBestseller: false, isAvailable: true },
  { _id: '19', name: 'Schezwan Fried Rice', category: 'Chinese', price: 180, description: 'Spicy fried rice tossed with vegetables and sauces', isBestseller: false, isAvailable: true },
  { _id: '20', name: 'Aloo Paratha', category: 'Punjabi', price: 130, description: 'Stuffed whole wheat flatbread served with yogurt and pickle', isBestseller: true, isAvailable: true },
  { _id: '21', name: 'Masala Puri', category: 'Punjabi', price: 120, description: 'Crispy puris served with spicy potato curry', isBestseller: false, isAvailable: true },
  { _id: '22', name: 'Pineapple Juice', category: 'Beverages', price: 90, description: 'Fresh pineapple juice with a burst of sweetness', isBestseller: false, isAvailable: true },
  { _id: '23', name: 'Dry Fruit Rabri', category: 'Desserts', price: 140, description: 'Creamy sweet dish with nuts and saffron', isBestseller: true, isAvailable: true },
];

// Pre-assign images so they're stable
const assignedImages = {};
let itemCounters = {};
fallbackItems.forEach(item => {
  const arr = itemImages[item.category] || itemImages['North Indian'];
  itemCounters[item.category] = itemCounters[item.category] || 0;
  assignedImages[item._id] = arr[itemCounters[item.category] % arr.length];
  itemCounters[item.category]++;
});

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [imgMap, setImgMap] = useState({});
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    api.get('/menu?available=true')
      .then(res => {
        const data = res.data.data || [];
        setItems(data);
        // Assign images to backend items
        const newImgMap = {};
        const counters = {};
        data.forEach(item => {
          const arr = itemImages[item.category] || itemImages['North Indian'];
          counters[item.category] = counters[item.category] || 0;
          newImgMap[item._id] = item.image || arr[counters[item.category] % arr.length];
          counters[item.category]++;
        });
        setImgMap(newImgMap);
        setFiltered(data);
      })
      .catch(() => {
        const fallbackData = fallbackItems;
        setItems(fallbackData);
        const newImgMap = {};
        const counters = {};
        fallbackData.forEach(item => {
          const arr = itemImages[item.category] || itemImages['North Indian'];
          counters[item.category] = counters[item.category] || 0;
          newImgMap[item._id] = item.image || arr[counters[item.category] % arr.length];
          counters[item.category]++;
        });
        setImgMap(newImgMap);
        setFiltered(fallbackData);
        setLoadError('');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = items;
    if (activeCategory !== 'All') result = result.filter(i => i.category === activeCategory);
    if (search) result = result.filter(i =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.description?.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [activeCategory, search, items]);

  const heroImg = categoryHeroes[activeCategory] || categoryHeroes['All'];

  return (
    <div className="pt-20 min-h-screen bg-cream">

      {/* ── Dynamic Header with category image ── */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeCategory}
            src={heroImg}
            alt={activeCategory}
            className="w-full h-full object-cover absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/70 via-primary-900/60 to-primary-900/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div key={activeCategory + '-text'} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">100% Pure Vegetarian</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-2 mb-3">
              {activeCategory === 'All' ? 'Our Menu' : activeCategory}
            </h1>
            <p className="text-white/70 text-base max-w-xl mx-auto">
              {activeCategory === 'All'
                ? 'Crafted with love, served with joy. Every dish tells a story of tradition.'
                : `Explore our ${activeCategory} specialties`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Search ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative mb-8 max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search dishes, ingredients..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-white shadow-md focus:border-primary-700 focus:ring-2 focus:ring-primary-700/20 outline-none transition-all text-base"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">✕</button>
          )}
        </motion.div>

        {/* ── Category Pills with images ── */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-10 scrollbar-hide justify-start md:justify-center">
          {categories.map((cat) => {
            const meta = categoryMeta[cat];
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 border-2 ${
                  activeCategory === cat
                    ? 'bg-primary-700 text-white border-primary-700 shadow-lg shadow-primary-700/25'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border border-white/50">
                  <img src={meta.img} alt={cat} className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
                </div>
                <span>{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* ── Results bar ── */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 text-sm">
            Showing <span className="font-bold text-primary-700">{filtered.length}</span> dishes
            {activeCategory !== 'All' && <span> in <span className="text-primary-700">{activeCategory}</span></span>}
          </p>
          <div className="flex items-center gap-2 text-green-700 text-sm font-semibold bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
            <Leaf className="w-4 h-4" /> 100% Pure Veg
          </div>
        </div>

        {/* ── Grid ── */}
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                  <div className="h-48 shimmer" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 shimmer rounded w-3/4" />
                    <div className="h-3 shimmer rounded w-full" />
                    <div className="h-3 shimmer rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
              <div className="text-7xl mb-4">🔍</div>
              <h3 className="text-xl font-display font-semibold text-gray-700 mb-2">
                {loadError ? 'Menu unavailable' : 'No dishes found'}
              </h3>
              <p className="text-gray-400 mb-4">{loadError || 'Try a different search or category'}</p>
              {!loadError && (
                <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="btn-primary text-sm px-6 py-2.5">
                  Clear Filters
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item, i) => {
                const imgSrc = imgMap[item._id] || categoryMeta[item.category]?.img;
                return (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      {imgErrors[item._id] ? (
                        <div className="w-full h-full gradient-primary flex items-center justify-center">
                          <span className="text-5xl">{categoryMeta[item.category]?.emoji || '🍽️'}</span>
                        </div>
                      ) : (
                        <motion.img
                          src={imgSrc}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                          onError={() => setImgErrors(prev => ({ ...prev, [item._id]: true }))}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                      {/* Badges */}
                      {item.isBestseller && (
                        <div className="absolute top-3 left-3 bg-gold-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <Star className="w-3 h-3 fill-white" /> Best
                        </div>
                      )}
                      <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        🌿 Veg
                      </div>
                      <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full border border-white/30">
                        {item.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-gray-900 group-hover:text-primary-700 transition-colors leading-tight text-base">
                          {item.name}
                        </h3>
                        <div className="text-primary-700 font-bold text-lg whitespace-nowrap flex-shrink-0">
                          ₹{item.price}
                        </div>
                      </div>
                      {item.description && (
                        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3">{item.description}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className={`w-3.5 h-3.5 ${j < 4 ? 'fill-gold-400 text-gold-400' : 'text-gray-200 fill-gray-200'}`} />
                          ))}
                        </div>
                        {!item.isAvailable && (
                          <span className="text-red-500 text-xs font-medium">Unavailable</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
