#!/usr/bin/env node

console.log('🚀 Starting VitalsVantage Backend Server...\n');

// Set environment variables for production mode
process.env.NODE_ENV = 'development';
process.env.PORT = '3001';
process.env.JWT_SECRET = 'vitalsvantage-secret-key-change-in-production';
process.env.CORS_ORIGIN = 'http://localhost:5173';

// Start the server
require('./src/server.js');