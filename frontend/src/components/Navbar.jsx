import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf, Phone } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-primary-700/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-primary-700/40 transition-shadow duration-300">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className={`font-display font-bold text-lg leading-tight transition-colors duration-300 ${scrolled ? 'text-primary-700' : 'text-white'}`}>
                Vrundavan
              </div>
              <div className={`text-xs leading-tight transition-colors duration-300 ${scrolled ? 'text-gold-500' : 'text-gold-300'}`}>
                Pure Veg Restaurant
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-700 text-white shadow-md'
                      : scrolled
                      ? 'text-gray-700 hover:bg-primary-50 hover:text-primary-700'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                  }`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+910000000000"
              className={`hidden md:flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                scrolled ? 'text-primary-700' : 'text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>Reserve a Table</span>
            </a>
            <Link to="/admin/login" className={`hidden md:block text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
              scrolled
                ? 'border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white'
                : 'border-white/50 text-white hover:bg-white hover:text-primary-700'
            }`}>
              Staff Login
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-primary-700' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-700 text-white'
                        : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700'
                    }`
                  }
                  end={link.to === '/'}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/admin/login" className="block px-4 py-3 text-sm font-medium text-gold-600 hover:bg-gold-50 rounded-xl transition-colors">
                🔐 Staff Login
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
