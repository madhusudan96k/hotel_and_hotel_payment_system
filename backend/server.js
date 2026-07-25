const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db');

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

// Application configuration is supplied through environment variables.
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Security, request logging, cross-origin access, and request-body parsing.
app.use(helmet());
app.use(morgan(isProduction ? 'combined' : 'dev'));
app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin header (for example health checks) are allowed.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error('Not allowed by CORS');
    error.status = 403;
    return callback(error);
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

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

// This runs only after every valid route above has had a chance to respond.
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Centralized error handler. It must be registered last and have four arguments.
app.use((err, req, res, next) => {
  console.error(err.stack || err);

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request body',
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.status && err.message ? err.message : 'Internal Server Error',
    ...(isProduction ? {} : { stack: err.stack }),
  });
});

// Connect to MongoDB before accepting HTTP traffic.
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log('Vrundavan Restaurant API ready');
    });
  } catch (error) {
    console.error(`Unable to start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
