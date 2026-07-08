import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const contactInfo = [
  { icon: MapPin,  title: 'Address',   lines: ['123 Temple Road, Near Main Market', 'City - 380001, Gujarat, India'], color: 'bg-green-100 text-green-700', bg: 'from-green-400 to-emerald-600' },
  { icon: Phone,   title: 'Phone',     lines: ['+91 98765 43210', '+91 87654 32100'],                                  color: 'bg-blue-100 text-blue-700',   bg: 'from-blue-400 to-blue-600' },
  { icon: Mail,    title: 'Email',     lines: ['info@vrundavan.com', 'reservation@vrundavan.com'],                      color: 'bg-purple-100 text-purple-700', bg: 'from-purple-400 to-purple-600' },
  { icon: Clock,   title: 'Hours',     lines: ['Mon–Fri: 11 AM – 11 PM', 'Sat–Sun: 9 AM – 11 PM'],                    color: 'bg-amber-100 text-amber-700', bg: 'from-amber-400 to-orange-500' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', guests: '2', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/reservations', form);
      setSubmitted(true);
      toast.success('Reservation request sent! We\'ll contact you shortly. 🙏');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to send reservation request. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-cream">

      {/* ── Hero ── */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85&auto=format&fit=crop"
          alt="Contact Vrundavan"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-800/70 to-primary-900/90" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-2 mb-4">Contact & Reservations</h1>
            <p className="text-white/70 text-lg">Reserve a table or ask us anything — we're here to help</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {contactInfo.map(({ icon: Icon, title, lines, color, bg }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${bg} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-gray-800 text-lg mb-2">{title}</h3>
              {lines.map((line) => (
                <p key={line} className="text-gray-500 text-sm leading-relaxed">{line}</p>
              ))}
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left: Map + Photos */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
            {/* Map Placeholder */}
            <div className="rounded-3xl overflow-hidden shadow-xl h-72 relative group">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop"
                alt="Our location"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary-900/60 flex flex-col items-center justify-center gap-3 text-white">
                <div className="w-14 h-14 rounded-full bg-gold-500 flex items-center justify-center shadow-2xl">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-xl">Vrundavan Restaurant</div>
                  <div className="text-white/65 text-sm">123 Temple Road, City - 380001</div>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 bg-gold-500 hover:bg-gold-400 text-white text-sm px-6 py-2.5 rounded-full transition-colors font-semibold shadow-lg"
                >
                  Open in Google Maps ↗
                </a>
                <p className="text-white/35 text-xs italic">Google Maps will appear here</p>
              </div>
            </div>

            {/* Food preview images */}
            <div className="grid grid-cols-3 gap-3">
              {[
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=70&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&q=70&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&q=70&auto=format&fit=crop',
              ].map((src, i) => (
                <div key={i} className="rounded-2xl overflow-hidden h-24 shadow-md">
                  <img src={src} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                </div>
              ))}
            </div>

            {/* Working hours card */}
            <div className="bg-primary-700 rounded-3xl p-6 text-white">
              <h3 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold-400" /> Working Hours
              </h3>
              <div className="space-y-3">
                {[
                  { days: 'Monday – Friday', hours: '11:00 AM – 11:00 PM', active: true },
                  { days: 'Saturday', hours: '10:00 AM – 11:00 PM', active: true },
                  { days: 'Sunday', hours: '09:00 AM – 11:00 PM', active: true },
                ].map(item => (
                  <div key={item.days} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-white/70 text-sm">{item.days}</span>
                    <span className="text-gold-400 font-semibold text-sm">{item.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-green-400 text-sm font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                Open Now — We're ready to serve you!
              </div>
            </div>
          </motion.div>

          {/* Right: Reservation Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Form header with image */}
              <div className="relative h-36 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop"
                  alt="Dine with us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-700/60 flex items-center px-8">
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white">Reserve a Table</h2>
                    <p className="text-white/70 text-sm">We'll confirm within 2 hours</p>
                  </div>
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-primary-700 mb-2">Request Sent!</h3>
                  <p className="text-gray-500 mb-6 text-sm leading-relaxed max-w-sm">
                    Thank you for reaching out! We'll confirm your reservation shortly via phone or email.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', guests: '2', date: '', message: '' }); }}
                    className="btn-primary text-sm"
                  >
                    Send Another Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="p-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Your Name *</label>
                      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="e.g. Rahul Sharma" className="input" />
                    </div>
                    <div>
                      <label className="label">Phone Number *</label>
                      <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required placeholder="+91 98765 43210" className="input" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Email Address</label>
                      <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} type="email" placeholder="your@email.com" className="input" />
                    </div>
                    <div>
                      <label className="label">Preferred Date</label>
                      <input value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} type="date" className="input" min={new Date().toISOString().split('T')[0]} />
                    </div>
                  </div>
                  <div>
                    <label className="label">Number of Guests</label>
                    <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} className="input">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, '20+'].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Special Requests</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Special occasion? Birthday? Dietary requirements? Let us know..."
                      rows={3}
                      className="input resize-none"
                    />
                  </div>
                  <button type="submit" disabled={sending} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed">
                    {sending ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-5 h-5" /> Send Reservation Request</>
                    )}
                  </button>
                  <p className="text-center text-gray-400 text-xs">
                    🙏 We'll contact you to confirm your reservation within 2 hours of your request.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
