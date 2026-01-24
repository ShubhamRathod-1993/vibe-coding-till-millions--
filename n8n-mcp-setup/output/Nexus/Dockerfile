# Multi-stage Dockerfile for Nexus application

# Stage 1: Build frontend
FROM node:18-alpine as frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build backend
FROM node:18-alpine as backend-builder
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
RUN npm run build

# Stage 3: Production image
FROM node:18-alpine
WORKDIR /app

# Copy built frontend
COPY --from=frontend-builder /app/frontend/dist ./frontend-dist

# Copy built backend
COPY --from=backend-builder /app/backend/dist ./backend-dist
COPY --from=backend-builder /app/backend/package*.json ./backend-dist/

# Install production dependencies
WORKDIR /app/backend-dist
RUN npm install --production

# Copy configuration
COPY config/env.example ./backend-dist/.env

# Expose ports
EXPOSE 3001

# Start the application
CMD ["node", "index.js"]