import { motion } from 'framer-motion';
import { Heart, Target, Star, Users, Award, Leaf } from 'lucide-react';

const timeline = [
  { year: '2012', title: 'Our Humble Beginning', desc: 'Started with a small kitchen and a big dream to serve pure vegetarian food with love and tradition.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=75&auto=format&fit=crop' },
  { year: '2015', title: 'Growing Family', desc: 'Expanded to a 40-seat restaurant and introduced our signature South Indian menu to the delight of guests.', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=75&auto=format&fit=crop' },
  { year: '2018', title: 'Award Recognition', desc: 'Won the "Best Pure Veg Restaurant" award from the local hospitality association.', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75&auto=format&fit=crop' },
  { year: '2021', title: 'New Location', desc: 'Opened our premium dining area with garden seating to accommodate more happy families.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=75&auto=format&fit=crop' },
  { year: '2024', title: 'Today & Beyond', desc: 'Serving 500+ families daily with the same love, tradition, and commitment to purity.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=75&auto=format&fit=crop' },
];

const values = [
  { icon: Leaf, title: 'Purity', desc: 'Strictly no non-veg items. Every ingredient is carefully sourced and verified.', color: 'from-green-500 to-emerald-600' },
  { icon: Heart, title: 'Love', desc: 'Every dish is prepared with the warmth and care of a home kitchen.', color: 'from-rose-500 to-red-600' },
  { icon: Star, title: 'Quality', desc: 'We never compromise on quality of ingredients or cooking methods.', color: 'from-amber-500 to-orange-600' },
  { icon: Users, title: 'Community', desc: 'Building bonds over food and creating cherished memories for families.', color: 'from-blue-500 to-indigo-600' },
];

const teamMembers = [
  {
    name: 'Chef Ramesh Bhai',
    role: 'Head Chef & Co-Founder',
    specialty: 'North Indian & Punjabi',
    img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=75&auto=format&fit=crop',
    exp: '20+ Years',
  },
  {
    name: 'Chef Laxmi Devi',
    role: 'South Indian Specialist',
    specialty: 'South Indian & Snacks',
    img: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=300&q=75&auto=format&fit=crop',
    exp: '15+ Years',
  },
  {
    name: 'Chef Dinesh Kumar',
    role: 'Dessert & Sweets Expert',
    specialty: 'Desserts & Beverages',
    img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&q=75&auto=format&fit=crop',
    exp: '12+ Years',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">

      {/* ── Hero ── */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85&auto=format&fit=crop"
          alt="Vrundavan restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-800/70 to-primary-900/90" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Est. 2012</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mt-2 mb-4">About Vrundavan</h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              A family restaurant born from the love of pure vegetarian cuisine and the joy of sharing meals.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Story ── */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Who We Are</span>
              <h2 className="section-title mt-2 mb-6">A Story Born from Tradition</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Vrundavan Pure Veg Family Restaurant was founded with a heartfelt mission: to bring authentic flavors of traditional vegetarian Indian cuisine to every family's table. What started as a small home kitchen has grown into a beloved dining destination.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Our name "Vrundavan" — inspired by the sacred grove of Lord Krishna — reflects our commitment to purity, joy, and divine taste. Every recipe has been passed down through generations, preserving the authentic essence of Indian vegetarian cooking.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe food is not just sustenance — it is a celebration of culture, family, and love. Every meal at Vrundavan is prepared with the same care as a home-cooked meal.
              </p>

              {/* Signature */}
              <div className="mt-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-400 shadow-lg">
                  <img src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=100&q=70&auto=format&fit=crop" alt="Founder" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-display font-bold text-primary-700">Ramesh Bhai Patel</div>
                  <div className="text-gray-500 text-sm">Founder & Head Chef</div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              {/* Main big image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-80 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop"
                  alt="Indian vegetarian food"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <div className="font-display font-bold text-xl">Authentic Recipes</div>
                    <div className="text-white/70 text-sm">Passed down through generations</div>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '500+', label: 'Happy Families', icon: '👨‍👩‍👧‍👦' },
                  { value: '50+', label: 'Menu Items', icon: '🍽️' },
                  { value: '10+', label: 'Years of Service', icon: '🏆' },
                  { value: '100%', label: 'Pure Vegetarian', icon: '🌿' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100">
                    <div className="text-3xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-display font-bold text-primary-700">{stat.value}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Core Values</span>
            <h2 className="section-title mt-2">What Drives Us Every Day</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400" />
              <span className="text-gold-500 text-xl">🌺</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-7 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-primary-700 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Journey</span>
            <h2 className="section-title mt-2">A Decade of Delight</h2>
          </motion.div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-700 via-gold-500 to-primary-700 hidden md:block" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={`relative flex items-start gap-6 mb-10 md:mb-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gold-500 border-4 border-white shadow-lg z-10 items-center justify-center top-6" />

                {/* Card */}
                <div className="md:w-5/12 w-full">
                  <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group">
                    <div className="h-40 overflow-hidden">
                      <motion.img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="inline-block bg-gold-100 text-gold-700 font-bold text-sm px-3 py-1 rounded-full mb-2">{item.year}</div>
                      <h3 className="font-display font-bold text-primary-700 text-lg mb-2">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our People</span>
            <h2 className="section-title mt-2">The Culinary Masters</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="text-center group"
              >
                <div className="relative inline-block mb-5">
                  <div className="w-40 h-40 rounded-full overflow-hidden mx-auto border-4 border-gold-100 shadow-2xl group-hover:border-gold-400 transition-colors duration-300">
                    <motion.img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&q=75&auto=format&fit=crop'; }}
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-white text-xs font-bold shadow-lg border-2 border-white">
                    {member.exp.split('+')[0]}y
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-primary-700 mb-1">{member.name}</h3>
                <p className="text-gray-500 text-sm mb-1">{member.role}</p>
                <p className="text-gold-600 text-xs font-semibold bg-gold-50 inline-block px-3 py-1 rounded-full">{member.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85&auto=format&fit=crop"
          alt="Restaurant"
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/80 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center px-4 max-w-3xl"
          >
            <Target className="w-12 h-12 text-gold-400 mx-auto mb-4" />
            <h2 className="text-4xl font-display font-bold text-white mb-6">Our Mission</h2>
            <p className="text-white/80 text-xl leading-relaxed italic font-display">
              "To provide every family with an extraordinary dining experience through authentic vegetarian cuisine, prepared with the finest ingredients, cooked with love, and served with the warmth of Indian hospitality."
            </p>
            <div className="mt-6 text-gold-400 font-display text-lg">— The Vrundavan Family</div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
