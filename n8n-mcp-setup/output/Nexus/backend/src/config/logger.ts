import { createLogger, format, transports, Logger } from 'winston';
import path from 'path';
import { config } from './app';

// Custom log format
const logFormat = format.combine(
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.errors({ stack: true }),
  format.splat(),
  format.json()
);

// Create logger instance
const logger: Logger = createLogger({
  level: config.logLevel,
  format: logFormat,
  transports: [
    // Console transport
    new transports.Console({
      format: format.combine(
        format.colorize(),
        format.printf((info) => {
          return `${info.timestamp} [${info.level}]: ${info.message}`;
        })
      ),
    }),
    
    // File transports
    new transports.File({
      filename: path.join(config.logDirectory, 'error.log'),
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    
    new transports.File({
      filename: path.join(config.logDirectory, 'combined.log'),
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
  exitOnError: false,
});

// Create logs directory if it doesn't exist
import fs from 'fs';
if (!fs.existsSync(config.logDirectory)) {
  fs.mkdirSync(config.logDirectory, { recursive: true });
}

export default logger;