require('dotenv').config();
const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

const app = require('./app');
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
  if (!MONGODB_URI) {
    console.warn('MONGODB_URI is not configured. Starting API in development mode.');
  } else {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');
  }

  app.listen(PORT, () => {
    console.log(`Rohtash Sweets API listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Unable to start server:', error.message);
  process.exit(1);
});
