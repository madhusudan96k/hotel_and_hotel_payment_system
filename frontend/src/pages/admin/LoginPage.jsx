import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Leaf, Eye, EyeOff, LogIn, AlertCircle, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [form, setForm] = useState({ email: 'admin@vrundavan.com', password: 'admin123' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back! 🌿');
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">

      {/* Left panel — food image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=85&auto=format&fit=crop"
          alt="Vrundavan food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 to-primary-900/80" />

        {/* Overlay content */}
        <div className="absolute inset-0 flex flex-col justify-center px-12 text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center shadow-xl">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-xl">Vrundavan</div>
                <div className="text-white/60 text-xs">Pure Veg Family Restaurant</div>
              </div>
            </div>

            <h2 className="text-4xl font-display font-bold leading-tight mb-4">
              Restaurant Management System
            </h2>
            <p className="text-white/65 text-base leading-relaxed mb-8">
              Manage your billing, tables, orders, menu and analytics all from one beautiful dashboard.
            </p>

            {/* Feature list */}
            <div className="space-y-3">
              {[
                '🧾 Smart Billing with UPI QR',
                '🪑 Real-time Table Management',
                '👨‍🍳 Kitchen Order Tracking',
                '📊 Revenue Analytics & Reports',
                '🌿 Menu Management',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm text-white/80">
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Food image credits floating cards */}
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex gap-2">
            {[
              'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=80&q=60&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=80&q=60&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=80&q=60&auto=format&fit=crop',
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="w-14 h-14 rounded-xl overflow-hidden border-2 border-white/30 shadow-xl"
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
            <div className="flex items-center ml-2 text-white/50 text-xs">& more delicious dishes...</div>
          </div>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 relative">
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #d4a017 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />

        {/* Floating background food image */}
        <div className="absolute inset-0 lg:hidden">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=60&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md"
        >
          {/* Logo area */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 rounded-2xl bg-gold-500 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-gold-500/40"
            >
              <Leaf className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl font-display font-bold text-white">Vrundavan</h1>
            <p className="text-white/50 text-sm mt-1">Restaurant Management System</p>
          </div>

          {/* Card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/40 p-8 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-primary-700" />
              <h2 className="text-2xl font-display font-bold text-primary-700">Admin Login</h2>
            </div>
            <p className="text-gray-400 text-sm mb-6 ml-7">Sign in to manage your restaurant</p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 text-sm"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@vrundavan.com"
                  required
                  className="input"
                  id="login-email"
                />
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter your password"
                    required
                    className="input pr-12"
                    id="login-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                id="login-btn"
                className="btn-primary w-full justify-center py-4 text-base mt-2 disabled:opacity-70"
              >
                {loading ? (
                  <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
                ) : (
                  <><LogIn className="w-5 h-5" /> Sign In</>
                )}
              </button>
            </form>

            {/* Credentials hint */}
            <div className="mt-5 p-4 bg-primary-50 rounded-xl text-sm text-primary-700 border border-primary-100">
              <p className="font-semibold mb-1.5">🔐 Default Credentials</p>
              <p className="text-xs text-gray-500 mb-1">First run: POST <code className="bg-gray-100 px-1 rounded">/api/auth/seed-defaults</code></p>
              <p>Admin: <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">admin@vrundavan.com</code> / <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">admin123</code></p>
              <p>Staff: <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">staff@vrundavan.com</code> / <code className="bg-primary-100 px-1.5 py-0.5 rounded text-xs">staff123</code></p>
            </div>
          </div>

          <p className="text-center text-white/30 text-xs mt-6">
            © 2024 Vrundavan Pure Veg Restaurant. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
