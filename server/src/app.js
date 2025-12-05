/**
 * Land & Dispute Validator (LandCheck) - Express Application Setup
 * Professional Express configuration with security, middlewares, and routing
 */

import express from 'express';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';

// Import custom middlewares using subpath imports
import { globalErrorHandler } from '#middlewares/globalErrorHandler.js';
import { attachRequestId, globalResponse } from '#utils/globalResponsUtil.js';
import notFoundHandler from '#middlewares/notFoundHandler.js';
import { logger, httpLogger } from '#utils/loggerUtil.js';
import { globalRateLimiter } from '#middlewares/rateLimiter.js';
import securityMiddleware from '#middlewares/securityMiddleware.js';

// Import routes
import v1Routes from '#routes/v1/index.js';

/**
 * Create Express application
 */
const app = express();

/**
 * Trust proxy - Important for rate limiting and IP detection behind reverse proxies
 */
app.set('trust proxy', 1);

/**
 * Security Middlewares
 */
// Apply security middlewares (helmet, cors, hpp, xss)
app.use(securityMiddleware);

/**
 * CORS configuration (standard, professional, and secure)
 */
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map(origin => origin.trim()) || [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Length', 'X-Kuma-Revision'],
  optionsSuccessStatus: 204,
  maxAge: 86400,
}));

/**
 * Request Processing Middlewares
 */
// Compression for response optimization
app.use(compression());

// Body parsing
app.use(express.json({ 
  limit: '10mb',
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parsing
app.use(cookieParser());

/**
 * Custom Middlewares
 */
// Attach request ID for tracing
app.use(attachRequestId);

// HTTP request logging
app.use(httpLogger);

// Global response helper
app.use(globalResponse);

/**
 * Rate Limiting
 */
// Apply global rate limiter to all API routes
app.use('/api', globalRateLimiter(1000, 15)); // Example: 1000 req/15min globally

/**
 * API Routes
 */
app.use('/api/', v1Routes);

/**
 * Error Handling Middlewares
 * Order matters: 404 handler first, then global error handler
 */
app.use(notFoundHandler);
app.use(globalErrorHandler);

/**
 * Export the Express application
 */
export default app;