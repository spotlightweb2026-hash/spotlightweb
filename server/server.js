import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import compression from 'compression';
import connectDB from './src/config/db.js';
import errorHandler from './src/middlewares/errorHandler.js';
import authRoutes from './src/routes/authRoutes.js';
import serviceRoutes from './src/routes/serviceRoutes.js';
import blogRoutes from './src/routes/blogRoutes.js';

console.log('--- DIAGNOSTIC START ---');
console.log('authRoutes:', typeof authRoutes);
console.log('serviceRoutes:', typeof serviceRoutes);
console.log('errorHandler:', typeof errorHandler);
console.log('connectDB:', typeof connectDB);
console.log('--- DIAGNOSTIC END ---');

const start = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to Database');

    const app = express();

    app.use(compression()); // Gzip compression
    app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true }));

    console.log('Registering routes...');
    app.use('/api/admin', authRoutes);
    app.use('/api/services', serviceRoutes);
    app.use('/api/blogs', blogRoutes);

    app.get('/api/health', (req, res) => {
      res.status(200).json({ success: true, message: '✅ Stage & Spotlight API is running.' });
    });

    app.use((req, res) => {
      res.status(404).json({ success: false, message: 'Route not found.' });
    });

    app.use(errorHandler);

    const PORT = parseInt(process.env.PORT) || 5000;
    app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

start();
