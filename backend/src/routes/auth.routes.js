const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');
const config = require('../config/env');

const signToken = (id) => jwt.sign({ id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

// Bootstrap the very first administrator only; after setup, only admins can add users.
const allowInitialAdminOrAdmin = async (req, res, next) => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) return next();
    return protect(req, res, () => adminOnly(req, res, next));
  } catch (error) {
    return next(error);
  }
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email and password are required.' });

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });

    if (!user.isActive)
      return res.status(403).json({ success: false, message: 'Account is deactivated.' });

    const token = signToken(user._id);
    res.json({ success: true, token, user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/register (admin only after first user)
router.post('/register', allowInitialAdminOrAdmin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ success: false, message: 'Email already registered.' });

    // First user is always admin
    const userCount = await User.countDocuments();
    const user = await User.create({ name, email, password, role: userCount === 0 ? 'admin' : (role || 'staff') });
    const token = signToken(user._id);
    res.status(201).json({ success: true, token, user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

// POST /api/auth/seed - Seed admin user
router.post('/seed', async (req, res) => {
  try {
    if (config.env === 'production') {
      return res.status(403).json({ success: false, message: 'Seed endpoints are disabled in production.' });
    }
    const count = await User.countDocuments();
    if (count > 0) return res.json({ success: false, message: 'Users already exist.' });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@vrundavan.com',
      password: 'admin123',
      role: 'admin',
    });
    res.json({ success: true, message: 'Admin user created.', email: admin.email });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/seed-defaults - Reset local default users
router.post('/seed-defaults', async (req, res) => {
  try {
    if (config.env === 'production') {
      return res.status(403).json({ success: false, message: 'Default user reset is disabled in production.' });
    }

    const defaults = [
      { name: 'Admin', email: 'admin@vrundavan.com', password: 'admin123', role: 'admin' },
      { name: 'Staff', email: 'staff@vrundavan.com', password: 'staff123', role: 'staff' },
    ];

    for (const account of defaults) {
      const user = await User.findOne({ email: account.email });
      if (user) {
        user.name = account.name;
        user.password = account.password;
        user.markModified('password');
        user.role = account.role;
        user.isActive = true;
        await user.save();
      } else {
        await User.create({ ...account, isActive: true });
      }
    }

    res.json({
      success: true,
      message: 'Default users are ready.',
      users: defaults.map(({ email, password, role }) => ({ email, password, role })),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
