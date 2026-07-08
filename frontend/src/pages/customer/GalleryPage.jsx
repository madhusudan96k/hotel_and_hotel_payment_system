import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const galleryItems = [
  // Food
  { id: 1, img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=700&q=80&auto=format&fit=crop', title: 'Dal Makhani', category: 'Food', span: 'tall' },
  { id: 2, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=80&auto=format&fit=crop', title: 'Paneer Tikka', category: 'Food', span: 'normal' },
  { id: 3, img: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=700&q=80&auto=format&fit=crop', title: 'Masala Dosa', category: 'Food', span: 'normal' },
  // Restaurant
  { id: 4, img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80&auto=format&fit=crop', title: 'Restaurant Interior', category: 'Restaurant', span: 'wide' },
  { id: 5, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80&auto=format&fit=crop', title: 'Gulab Jamun', category: 'Food', span: 'normal' },
  { id: 6, img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80&auto=format&fit=crop', title: 'Dining Hall', category: 'Restaurant', span: 'tall' },
  { id: 7, img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80&auto=format&fit=crop', title: 'Food Spread', category: 'Food', span: 'wide' },
  { id: 8, img: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=700&q=80&auto=format&fit=crop', title: 'Mango Lassi', category: 'Food', span: 'normal' },
  { id: 9, img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80&auto=format&fit=crop', title: 'Garden Seating', category: 'Restaurant', span: 'normal' },
  { id: 10, img: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80&auto=format&fit=crop', title: 'Butter Naan', category: 'Food', span: 'normal' },
  { id: 11, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80&auto=format&fit=crop', title: 'Indian Thali', category: 'Food', span: 'tall' },
  { id: 12, img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=700&q=80&auto=format&fit=crop', title: 'Veg Curry', category: 'Food', span: 'normal' },
  { id: 13, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700&q=80&auto=format&fit=crop', title: 'Biryani Rice', category: 'Food', span: 'wide' },
  { id: 14, img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=80&auto=format&fit=crop', title: 'North Indian Platter', category: 'Food', span: 'normal' },
  { id: 15, img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700&q=80&auto=format&fit=crop', title: 'Chinese Noodles', category: 'Food', span: 'normal' },
  { id: 16, img: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=700&q=80&auto=format&fit=crop', title: 'Kheer Dessert', category: 'Food', span: 'normal' },
];

const filterCats = ['All', 'Food', 'Restaurant'];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [loadError, setLoadError] = useState({});

  const filtered = active === 'All' ? galleryItems : galleryItems.filter(g => g.category === active);

  const navigate = (dir) => {
    const idx = filtered.findIndex(g => g.id === lightbox.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-950">

      {/* ── Hero ── */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85&auto=format&fit=crop"
          alt="Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-950" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Visual Journey</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mt-2 mb-3">Our Gallery</h1>
            <p className="text-white/65 text-lg">A glimpse into our world of pure vegetarian delight</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Filter tabs */}
        <div className="flex gap-3 justify-center mb-10 flex-wrap">
          {filterCats.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActive(cat)}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 border-2 ${
                active === cat
                  ? 'bg-gold-500 border-gold-500 text-white shadow-lg shadow-gold-500/30'
                  : 'border-white/20 text-white/70 hover:border-gold-400 hover:text-white'
              }`}
            >
              {cat} {cat !== 'All' && `(${galleryItems.filter(g => g.category === cat).length})`}
            </motion.button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 space-y-3"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                onClick={() => setLightbox(item)}
                className={`break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative ${
                  item.span === 'tall' ? 'h-72' : item.span === 'wide' ? 'h-44' : 'h-52'
                }`}
              >
                {loadError[item.id] ? (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white/40 text-sm">
                    Image unavailable
                  </div>
                ) : (
                  <motion.img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    onError={() => setLoadError(prev => ({ ...prev, [item.id]: true }))}
                    loading="lazy"
                  />
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                  <div className="text-white font-display font-semibold text-base translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </div>
                  <div className="text-white/60 text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.category}
                  </div>
                </div>

                {/* Zoom icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>

                {/* Category badge */}
                <div className="absolute bottom-3 right-3 bg-gold-500/90 text-white text-xs font-bold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            {/* Image */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={lightbox.img.replace('w=700', 'w=1200')}
                alt={lightbox.title}
                className="w-full h-full object-cover max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="text-white font-display font-bold text-2xl">{lightbox.title}</div>
                <div className="text-white/60 text-sm">{lightbox.category}</div>
              </div>
            </motion.div>

            {/* Controls */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={e => { e.stopPropagation(); navigate(-1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors border border-white/20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={e => { e.stopPropagation(); navigate(1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors border border-white/20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-sm">
              {filtered.findIndex(g => g.id === lightbox.id) + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
