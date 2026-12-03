const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

app.use(helmet());
if (process.env.NODE_ENV !== 'production') {
  app.use(
    cors({
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    })
  );
}
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
  })
);

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Rohtash Sweets API is running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    authenticationConfigured: Boolean(process.env.JWT_SECRET),
  });
});

app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database is unavailable. Configure MONGODB_URI and start the database.',
    });
  }
  next();
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/catalogRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve(__dirname, '../frontend/dist')));
}

app.use((req, res) => {
  if (
    process.env.NODE_ENV === 'production' &&
    req.method === 'GET' &&
    !req.path.startsWith('/api/') &&
    !path.extname(req.path)
  ) {
    return res.sendFile(path.resolve(__dirname, '../frontend/dist/index.html'));
  }

  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || (err.code === 11000 ? 409 : err.name === 'CastError' ? 400 : 500);
  res.status(statusCode).json({
    success: false,
    message: err.code === 11000 ? 'A record with this value already exists' : err.name === 'CastError' ? 'Invalid resource identifier' : err.message || 'Internal server error',
  });
});

module.exports = app;
