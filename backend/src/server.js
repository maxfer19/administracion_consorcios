require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const http = require('http');
const socketio = require('socket.io');

// Import configurations
const { sequelize } = require('./config/database');
const redisClient = require('./config/redis');
const logger = require('./config/logger');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const rateLimiter = require('./middleware/rateLimiter');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const buildingRoutes = require('./routes/buildingRoutes');
const unitRoutes = require('./routes/unitRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const communicationRoutes = require('./routes/communicationRoutes');
const documentRoutes = require('./routes/documentRoutes');
const amenityRoutes = require('./routes/amenityRoutes');
const providerRoutes = require('./routes/providerRoutes');
const workOrderRoutes = require('./routes/workOrderRoutes');
const auditRoutes = require('./routes/auditRoutes');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = socketio(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Store io instance in app for use in routes/controllers
app.set('io', io);

// Middleware
app.use(helmet()); // Security headers
app.use(compression()); // Compress responses
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: message => logger.info(message.trim()) }
  }));
}

// Rate limiting
app.use('/api/', rateLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/buildings', buildingRoutes);
app.use('/api/units', unitRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/communications', communicationRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/amenities', amenityRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/work-orders', workOrderRoutes);
app.use('/api/audit', auditRoutes);

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Socket.io connection handling
io.on('connection', (socket) => {
  logger.info(`Socket connected: ${socket.id}`);

  socket.on('join-building', (buildingId) => {
    socket.join(`building-${buildingId}`);
    logger.info(`Socket ${socket.id} joined building-${buildingId}`);
  });

  socket.on('leave-building', (buildingId) => {
    socket.leave(`building-${buildingId}`);
    logger.info(`Socket ${socket.id} left building-${buildingId}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Socket disconnected: ${socket.id}`);
  });
});

// Error handling middleware (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Server initialization
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    logger.info('✅ Database connection established successfully');

    // Sync database models (in development only)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: false });
      logger.info('✅ Database models synchronized');
    }

    // Test Redis connection
    await redisClient.ping();
    logger.info('✅ Redis connection established successfully');

    // Start server
    server.listen(PORT, () => {
      logger.info(`🚀 Komunidad Backend Server running on port ${PORT}`);
      logger.info(`📱 Environment: ${process.env.NODE_ENV}`);
      logger.info(`🌐 CORS enabled for: ${process.env.CORS_ORIGIN}`);
    });
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(async () => {
    logger.info('HTTP server closed');
    await sequelize.close();
    await redisClient.quit();
    process.exit(0);
  });
});

process.on('SIGINT', async () => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(async () => {
    logger.info('HTTP server closed');
    await sequelize.close();
    await redisClient.quit();
    process.exit(0);
  });
});

startServer();

module.exports = { app, io };
