/**
 * AIROFL Backend - Main Server Entry
 * AI Meme Fusion Coin Platform
 */

import fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyHelmet from '@fastify/helmet';
import fastifyRateLimit from '@fastify/rate-limit';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { join } from 'path';
import { readFileSync } from 'fs';

// Initialize Fastify server
const server = fastify({
  logger: true,
});

// Security: CORS
server.register(fastifyCors, {
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
});

// Security: Helmet
server.register(fastifyHelmet);

// Rate Limiting
server.register(fastifyRateLimit, {
  max: 100,
  timeWindow: '1 minute',
});

// API Documentation
if (process.env.NODE_ENV === 'development') {
  server.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'AIROFL API',
        description: 'AI Meme Fusion Coin Platform API',
        version: '1.0.0',
      },
      servers: [{ url: 'http://localhost:4000' }],
    },
  });
  
  server.register(fastifySwaggerUi, {
    routePrefix: '/docs',
  });
}

// Import and register routes
const routesPath = join(__dirname, 'routes');
const routeFiles = ['auth.routes', 'user.routes', 'token.routes', 'nft.routes', 'contest.routes'];

for (const file of routeFiles) {
  try {
    const route = await import(join(routesPath, file));
    if (route.default) {
      server.register(route.default);
    }
  } catch (error) {
    server.log.error(`Failed to load route ${file}: ${error.message}`);
  }
}

// Health check endpoint
server.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '4000');
    const host = process.env.HOST || '0.0.0.0';
    
    await server.listen({ port, host });
    
    server.log.info(`AIROFL Backend running on http://${host}:${port}`);
    server.log.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    
    if (process.env.NODE_ENV === 'development') {
      server.log.info(`API Docs available at http://${host}:${port}/docs`);
    }
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};

start();