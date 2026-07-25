const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db');
const config = require('./src/config/env');
const sanitizeRequest = require('./src/middleware/sanitizeRequest');
const { createRateLimiter } = require('./src/middleware/rateLimit');
const { notFound, errorHandler } = require('./src/middleware/errorHandler');

// Route imports
const authRoutes = require('./src/routes/auth.routes');
const menuRoutes = require('./src/routes/menu.routes');
const tableRoutes = require('./src/routes/table.routes');
const orderRoutes = require('./src/routes/order.routes');
const billRoutes = require('./src/routes/bill.routes');
const reportRoutes = require('./src/routes/report.routes');
const customerRoutes = require('./src/routes/customer.routes');
const reservationRoutes = require('./src/routes/reservation.routes');

const app = express();

// Render and most reverse proxies forward the original client address once.
app.set('trust proxy', 1);

// Security, request logging, cross-origin access, and request-body parsing.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(morgan(config.env === 'production' ? 'combined' : 'dev'));
app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin header (for example health checks) are allowed.
    if (!origin || config.corsOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error('Not allowed by CORS');
    error.status = 403;
    return callback(error);
  },
  credentials: true,
}));
app.use(createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: 'Too many requests. Please try again later.',
}));
app.use(express.json({ limit: config.requestBodyLimit }));
app.use(express.urlencoded({ extended: true }));
app.use(sanitizeRequest);

// Root endpoint for browsers and deployment checks.
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Vrundavan Restaurant API',
    status: 'Running',
    version: '1.0.0',
  });
});

// API routes.
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reservations', reservationRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Vrundavan Restaurant API is running',
    timestamp: new Date().toISOString(),
  });
});

// These must remain after every valid route.
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB before accepting HTTP traffic.
const startServer = async () => {
  try {
    await connectDB();

    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
      console.log('Vrundavan Restaurant API ready');
    });
  } catch (error) {
    console.error(`Unable to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
