#!/bin/bash

# VitalsVantage Setup Script
echo "🏥 Setting up VitalsVantage - AI Clinical Co-Pilot"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if MongoDB is running (optional)
if command -v mongosh &> /dev/null; then
    echo "✅ MongoDB CLI detected"
else
    echo "⚠️  MongoDB CLI not found. Using Docker MongoDB or ensure MongoDB is running."
fi

# Setup backend
echo ""
echo "📦 Setting up backend..."
cd backend
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created backend .env file"
else
    echo "✅ Backend .env file already exists"
fi

npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

# Setup frontend
echo ""
echo "🎨 Setting up frontend..."
cd ../frontend
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created frontend .env file"
else
    echo "✅ Frontend .env file already exists"
fi

npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "🚀 Quick Start Options:"
echo ""
echo "Option 1 - Development Mode:"
echo "  1. Start MongoDB (if not using Docker)"
echo "  2. Terminal 1: cd backend && npm run dev"
echo "  3. Terminal 2: cd frontend && npm run dev"
echo "  4. Visit: http://localhost:5173"
echo ""
echo "Option 2 - Docker Mode:"
echo "  1. docker-compose up -d"
echo "  2. Visit: http://localhost:5173"
echo ""
echo "Option 3 - Seed Sample Data:"
echo "  1. Start the backend server"
echo "  2. Run: cd backend && npm run seed"
echo "  3. Use test credentials from README.md"
echo ""
echo "📚 Documentation: README.md"
echo "🔧 API Docs: http://localhost:3001/api-docs (after starting backend)"
echo ""
echo "Test Credentials:"
echo "  Doctor: doctor@vitalsvantage.com / doctor123"
echo "  Admin:  admin@vitalsvantage.com / admin123"