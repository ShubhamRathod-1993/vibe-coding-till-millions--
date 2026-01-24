import rateLimit from 'express-rate-limit';
import { config } from '../config/app';
import logger from '../config/logger';

export const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json({
      success: false,
      error: 'Too Many Requests',
      message: `You have exceeded the ${config.rateLimit.max} requests in ${config.rateLimit.windowMs / 1000 / 60} minutes limit!`,
    });
  },
  skip: (req) => {
    // Skip rate limiting in development for easier testing
    return config.nodeEnv === 'development';
  },
});