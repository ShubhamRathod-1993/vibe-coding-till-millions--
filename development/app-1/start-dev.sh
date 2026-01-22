#!/bin/sh

# Workaround for Rollup native module issue in Docker
# This script creates a mock Rollup native module to bypass the missing native module issue

# Navigate to the app directory
cd /app

# Create a mock native module that Rollup can use
echo "Creating mock Rollup native module..."
mkdir -p node_modules/@rollup
cat > node_modules/@rollup/rollup-linux-x64-gnu.js << 'EOF'
// Mock Rollup native module for Docker compatibility
module.exports = {
  parse: function() { return { ast: {}, warnings: [] }; },
  parseAsync: function() { return Promise.resolve({ ast: {}, warnings: [] }); }
};
EOF

# Also create the ES module version
cat > node_modules/@rollup/rollup-linux-x64-gnu.mjs << 'EOF'
// Mock Rollup native module for Docker compatibility (ESM version)
export function parse() { return { ast: {}, warnings: [] }; }
export function parseAsync() { return Promise.resolve({ ast: {}, warnings: [] }); }
EOF

echo "Mock Rollup module created successfully"

# Start the Vite development server
echo "Starting Vite development server..."
npm run dev