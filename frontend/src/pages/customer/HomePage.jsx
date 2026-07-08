import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, ChefHat, Leaf, Sparkles, Phone } from 'lucide-react';
import { useRef } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const testimonials = [
  { name: 'Priya Sharma', rating: 5, comment: 'Best pure veg food I\'ve ever had! The paneer tikka melts in your mouth. Will definitely return!', location: 'Mumbai', avatar: 'PS' },
  { name: 'Rajesh Patel', rating: 5, comment: 'Authentic home-style cooking. The ambiance is perfect for family dining. Highly recommended!', location: 'Ahmedabad', avatar: 'RP' },
  { name: 'Sunita Mehta', rating: 5, comment: 'Lovely restaurant with amazing food. The dal makhani and butter naan are simply divine!', location: 'Surat', avatar: 'SM' },
];

const features = [
  { icon: Leaf, title: '100% Pure Veg', desc: 'Strictly vegetarian kitchen with no cross-contamination', color: 'from-green-500 to-emerald-600' },
  { icon: ChefHat, title: 'Expert Chefs', desc: 'Trained culinary experts with decades of experience', color: 'from-amber-500 to-orange-600' },
  { icon: Award, title: 'Award Winning', desc: 'Multiple awards for best vegetarian restaurant', color: 'from-purple-500 to-violet-600' },
  { icon: Users, title: 'Family Dining', desc: 'Perfect atmosphere for family gatherings and celebrations', color: 'from-blue-500 to-cyan-600' },
];

const menuHighlights = [
  {
    name: 'Dal Makhani',
    desc: 'Slow-cooked black lentils in rich cream & spices',
    price: '₹200',
    cat: 'North Indian',
    bestseller: true,
    img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Paneer Tikka',
    desc: 'Marinated cottage cheese grilled in a tandoor oven',
    price: '₹220',
    cat: 'Starters',
    bestseller: true,
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80&auto=format&fit=crop',
  },
  {
    name: 'Masala Dosa',
    desc: 'Crispy golden dosa with spiced potato masala & chutneys',
    price: '₹120',
    cat: 'South Indian',
    bestseller: true,
    img: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=80&auto=format&fit=crop',
  },
];

const specialties = [
  { img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80&auto=format&fit=crop', label: 'Indian Thali' },
  { img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80&auto=format&fit=crop', label: 'Gulab Jamun' },
  { img: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80&auto=format&fit=crop', label: 'Mango Lassi' },
  { img: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&q=80&auto=format&fit=crop', label: 'Butter Naan' },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div className="overflow-hidden">

      {/* ══════════ HERO ══════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Parallax background image */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90&auto=format&fit=crop"
            alt="Vrundavan Restaurant ambiance"
            className="w-full h-full object-cover"
          />
          {/* Multi-layer overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/85 via-primary-800/75 to-primary-900/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 via-transparent to-primary-900/50" />
        </motion.div>

        {/* Floating food images */}
        {[
          { img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=150&q=70&auto=format&fit=crop', x: '5%', y: '20%', delay: 0 },
          { img: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=150&q=70&auto=format&fit=crop', x: '88%', y: '15%', delay: 1 },
          { img: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=150&q=70&auto=format&fit=crop', x: '6%', y: '65%', delay: 2 },
          { img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=150&q=70&auto=format&fit=crop', x: '87%', y: '68%', delay: 1.5 },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="absolute hidden lg:block pointer-events-none"
            style={{ left: item.x, top: item.y }}
            animate={{ y: [0, -18, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border-2 border-white/20 backdrop-blur-sm">
              <img src={item.img} alt="" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        ))}

        {/* Hero content */}
        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-white/90 text-sm px-5 py-2.5 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Pure Vegetarian • Family Dining Experience</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight mb-4"
          >
            Welcome to
            <span
              className="block text-transparent bg-clip-text mt-1"
              style={{ backgroundImage: 'linear-gradient(135deg, #d4a017, #f5d070, #d4a017)' }}
            >
              Vrundavan
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.15 }}
            className="text-xl md:text-2xl text-white/75 font-light max-w-2xl mx-auto mb-2"
          >
            Authentic Taste • Pure Vegetarian • Family Dining
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-gold-300 italic font-display text-lg mb-10"
          >
            "Pure Taste, Pure Tradition, Pure Happiness"
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 text-base shadow-2xl shadow-gold-500/40 hover:shadow-gold-400/50 hover:scale-105"
            >
              Explore Our Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-base"
            >
              <Phone className="w-5 h-5" /> Reserve a Table
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
          >
            {[
              { value: '500+', label: 'Happy Families', icon: '👨‍👩‍👧‍👦' },
              { value: '50+', label: 'Menu Items', icon: '🍽️' },
              { value: '10+', label: 'Years of Love', icon: '❤️' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-3xl font-display font-bold text-gold-400">{stat.value}</div>
                <div className="text-white/55 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-1.5 h-3 bg-gold-400 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ══════════ TRUST STRIP ══════════ */}
      <div className="bg-primary-700 py-4 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 whitespace-nowrap text-white/70 text-sm font-medium"
        >
          {Array.from({ length: 4 }).flatMap(() => [
            '🌿 100% Pure Vegetarian',
            '🏆 Award Winning Restaurant',
            '👨‍🍳 Expert Chefs',
            '🫙 Fresh Ingredients Daily',
            '✨ No Onion No Garlic Available',
            '📦 Catering Services',
          ]).map((item, i) => (
            <span key={i} className="flex-shrink-0">{item}</span>
          ))}
        </motion.div>
      </div>

      {/* ══════════ FEATURES ══════════ */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 via-gold-600 to-gold-400" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Why Choose Us</span>
            <h2 className="section-title mt-2">The Vrundavan Promise</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400" />
              <span className="text-gold-500 text-xl">🌿</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400" />
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map(({ icon: Icon, title, desc, color }) => (
              <motion.div
                key={title}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-7 text-center group border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg text-primary-700 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ MENU PREVIEW ══════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Chef's Picks</span>
            <h2 className="section-title mt-2">A Taste of Our Menu</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400" />
              <span className="text-gold-500 text-xl">✨</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {menuHighlights.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 group border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  {item.bestseller && (
                    <div className="absolute top-3 right-3 bg-gold-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <Star className="w-3 h-3 fill-white" /> Bestseller
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full border border-white/30">
                    {item.cat}
                  </div>
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" /> Veg
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-xl text-primary-700 group-hover:text-primary-600 transition-colors">{item.name}</h3>
                    <span className="text-gold-600 font-bold text-xl">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  <div className="mt-4 flex items-center gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-gold-400 text-gold-400" />
                    ))}
                    <span className="text-gray-400 text-xs ml-1">(120+ orders)</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Food grid preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10"
          >
            {specialties.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                className="relative rounded-2xl overflow-hidden h-36 group cursor-pointer shadow-md"
              >
                <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                  <span className="text-white font-semibold text-sm">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link to="/menu" className="btn-primary text-base px-12 py-4 shadow-lg hover:shadow-primary-700/30">
              View Full Menu <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ AMBIANCE SPLIT SECTION ══════════ */}
      <section className="py-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden min-h-72"
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85&auto=format&fit=crop"
              alt="Vrundavan restaurant interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary-900/30" />
            <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white">
              <div className="text-2xl font-display font-bold">Dine in Style</div>
              <div className="text-white/70 text-sm">Elegant interiors • Warm hospitality</div>
            </div>
          </motion.div>

          {/* Right: content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="gradient-primary flex flex-col justify-center px-10 py-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-hero-pattern opacity-10" />
            <div className="relative z-10">
              <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Our Space</span>
              <h2 className="text-4xl font-display font-bold text-white mt-3 mb-4 leading-tight">
                A Dining Experience Like No Other
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Step into Vrundavan and feel instantly at home. Our restaurant blends traditional Indian aesthetics with modern comfort to create a dining environment that's warm, welcoming, and perfect for the whole family.
              </p>
              <ul className="space-y-3 mb-8">
                {['Family-friendly seating for all group sizes', 'Air-conditioned indoor dining', 'Open garden seating area', 'Private dining available for events'].map(point => (
                  <li key={point} className="flex items-center gap-3 text-white/80 text-sm">
                    <span className="w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0 text-white text-xs">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-semibold px-7 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-gold-500/30">
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0d2b1a 0%, #1a4a2e 50%, #0d2b1a 100%)' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=60&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2">What Our Guests Say</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-16 bg-gold-400/50" />
              <Star className="w-5 h-5 fill-gold-400 text-gold-400" />
              <div className="h-px w-16 bg-gold-400/50" />
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="bg-white/8 backdrop-blur-md border border-white/15 rounded-3xl p-7 hover:bg-white/14 transition-all duration-300"
              >
                {/* Quote mark */}
                <div className="text-gold-400 text-5xl font-display leading-none mb-3 opacity-60">"</div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-6">{t.comment}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/45 text-xs">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl shadow-primary-700/10 overflow-hidden border border-gold-100"
          >
            {/* Top image strip */}
            <div className="h-48 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85&auto=format&fit=crop"
                alt="Restaurant"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 to-primary-900/70 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-1">🌿</div>
                  <div className="font-display font-bold text-2xl">Join the Vrundavan Family</div>
                </div>
              </div>
            </div>

            <div className="p-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-700 mb-3">
                Ready to Experience Pure Bliss?
              </h2>
              <p className="text-gray-500 mb-8 text-base max-w-xl mx-auto">
                Join hundreds of happy families who dine with us every day. Make your reservation today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/menu" className="btn-primary text-base px-8 py-4">
                  Explore Menu <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/contact" className="btn-outline text-base px-8 py-4">
                  Reserve a Table
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
