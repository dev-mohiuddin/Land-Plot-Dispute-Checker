/**
 * Database Configuration - MongoDB Connection
 * Professional MongoDB setup with connection pooling and error handling
 */

import mongoose from 'mongoose';
import { logger } from '#utils/loggerUtil.js';

/**
 * MongoDB connection options
 */
const mongoOptions = {
  // Connection settings
  maxPoolSize: 10, // Maximum number of connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds
  
  // Authentication & SSL (only if needed)
  // authSource: 'admin',
};

/**
 * Connection retry configuration
 */
const RETRY_CONFIG = {
  maxRetries: 5,
  initialDelay: 1000, // 1 second
  maxDelay: 30000, // 30 seconds
  backoffMultiplier: 2,
};

/**
 * Calculate delay for exponential backoff
 */
const calculateDelay = (attempt) => {
  const delay = RETRY_CONFIG.initialDelay * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
  return Math.min(delay, RETRY_CONFIG.maxDelay);
};

/**
 * Connect to MongoDB with retry logic
 */
export const connectDB = async (retryAttempt = 1) => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    
    if (!mongoUri) {
      throw new Error('MONGODB_URI environment variable is not defined');
    }
    
    logger.info(`🔄 Attempting to connect to MongoDB (Attempt ${retryAttempt}/${RETRY_CONFIG.maxRetries})...`);
    
    // Connect to MongoDB
    const connection = await mongoose.connect(mongoUri, mongoOptions);
    
    logger.info('🗃️ MongoDB connected successfully', {
      host: connection.connection.host,
      port: connection.connection.port,
      database: connection.connection.name,
    });
    
    // Return the connection
    return connection;
    
  } catch (error) {
    logger.error(`❌ MongoDB connection attempt ${retryAttempt} failed:`, {
      error: error.message,
      code: error.code,
      codeName: error.codeName,
    });
    
    // If we haven't exceeded max retries, retry with exponential backoff
    if (retryAttempt < RETRY_CONFIG.maxRetries) {
      const delay = calculateDelay(retryAttempt);
      logger.info(`⏳ Retrying connection in ${delay}ms...`);
      
      await new Promise(resolve => setTimeout(resolve, delay));
      return connectDB(retryAttempt + 1);
    }
    
    // If all retries failed, log and exit
    logger.error('🚨 All MongoDB connection attempts failed. Exiting...');
    process.exit(1);
  }
};

/**
 * Gracefully close database connection
 */
export const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    logger.info('🗃️ MongoDB connection closed gracefully');
  } catch (error) {
    logger.error('❌ Error closing MongoDB connection:', error);
  }
};

/**
 * MongoDB connection event listeners
 */
mongoose.connection.on('connected', () => {
  logger.info('✅ Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (error) => {
  logger.error('🚨 Mongoose connection error:', error);
});

mongoose.connection.on('disconnected', () => {
  logger.warn('⚠️ Mongoose disconnected from MongoDB');
});

/**
 * Handle application termination
 */
process.on('SIGINT', async () => {
  await disconnectDB();
  process.exit(0);
});

export default { connectDB, disconnectDB };
