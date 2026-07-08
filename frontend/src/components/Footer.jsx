import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Vrundavan</div>
                <div className="text-gold-400 text-xs">Pure Veg Restaurant</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Serving authentic pure vegetarian cuisine with love, tradition, and the finest ingredients since our founding.
            </p>
            <p className="text-gold-400 italic text-sm font-display">"Pure Taste, Pure Tradition, Pure Happiness"</p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-5 text-gold-400">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/about', label: 'About Us' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-500" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-5 text-gold-400">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">123 Temple Road, Near Main Market, City - 380001</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">info@vrundavan.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-5 text-gold-400">Opening Hours</h3>
            <ul className="space-y-3">
              {[
                { day: 'Mon – Fri', hours: '11:00 AM – 11:00 PM' },
                { day: 'Saturday', hours: '10:00 AM – 11:00 PM' },
                { day: 'Sunday', hours: '09:00 AM – 11:00 PM' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between text-sm">
                  <span className="text-white/60">{item.day}</span>
                  <span className="text-gold-400 font-medium">{item.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2 text-green-400 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>Open Now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">© 2024 Vrundavan Pure Veg Family Restaurant. All rights reserved.</p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            <span className="text-green-400">🌿</span> 100% Pure Vegetarian | FSSAI Licensed | GST Registered
          </p>
        </div>
      </div>
    </footer>
  );
}
