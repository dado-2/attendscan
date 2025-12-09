import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { mongoUri, port } from './config.js';
import authRoutes from './routes/auth.js';
import attendanceRoutes from './routes/attendance.js';

console.log('Starting server initialization...');
console.log('Port configured:', port);

const app = express();

console.log('Middleware setup...');
// Middleware
app.use(cors());
app.use(express.json());

console.log('Connecting to MongoDB...');
mongoose
  .connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((error) => {
    console.warn('⚠️  MongoDB not available - using demo mode');
    console.warn('   Error:', error.message);
  });

// Routes
console.log('Registering routes...');
app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);

console.log('Setting up health check...');
app.get('/api', (req, res) => {
  res.json({ message: 'SAMS Backend API is running', version: '1.0.0' });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Backend server is running',
    mongoConnected: mongoose.connection.readyState === 1
  });
});

// Error handling
console.log('Setting up error handler...');
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

console.log('About to start listening on port', port, '...');
const server = app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📊 API available at http://localhost:${port}/api`);
  if (mongoose.connection.readyState === 1) {
    console.log('✅ Connected to MongoDB');
  } else {
    console.log('⚠️  MongoDB not connected - ensure mongod is running');
  }
});

console.log('[DEBUG] app.listen() called, waiting for callback...');

server.on('error', (err) => {
  console.error('[ERROR] Server binding error:', err.code, err.message);
  process.exit(1);
});

server.on('listening', () => {
  console.log('[SUCCESS] Server is now listening!');
});
