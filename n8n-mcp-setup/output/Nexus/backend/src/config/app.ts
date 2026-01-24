import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3001,
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  
  // Database configuration (placeholder for future expansion)
  db: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/nexus',
  },
  
  // Security
  corsOrigin: process.env.CORS_ORIGIN || '*',
  jwtSecret: process.env.JWT_SECRET || 'nexus-secret-key-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  
  // Rate limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
  },
  
  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',
  logDirectory: process.env.LOG_DIRECTORY || 'logs',
};

export type AppConfig = typeof config;