# Dockerfile for AIROFL frontend app - Development setup

FROM node:18-slim

WORKDIR /app

# Copy package files first for better caching
COPY package.json ./
COPY package-lock.json ./

# Install dependencies
RUN npm install

# Copy all source files
COPY . ./

# Make the start script executable
RUN chmod +x start-dev.sh

# Expose port
EXPOSE 3000

# Start the development server using our custom script
ENV ROLLUP_NATIVE=false
CMD ["./start-dev.sh"]