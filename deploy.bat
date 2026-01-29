@echo off
echo 🚀 Starting VitalsVantage Deployment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
if not exist "node_modules" (
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install backend dependencies
        pause
        exit /b 1
    )
)

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd ..\frontend
if not exist "node_modules" (
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install frontend dependencies
        pause
        exit /b 1
    )
)

REM Build frontend for production
echo 🏗️ Building frontend for production...
npm run build
if %errorlevel% neq 0 (
    echo ❌ Failed to build frontend
    pause
    exit /b 1
)

cd ..

echo ✅ Deployment preparation complete!
echo.
echo 📋 Next steps:
echo 1. Configure your production environment variables in:
echo    - backend\.env.production
echo    - frontend\.env.production
echo.
echo 2. Start the application:
echo    - Backend: cd backend ^&^& npm start
echo    - Frontend: cd frontend ^&^& npm run start
echo.
echo 3. Or use Docker: docker-compose up -d
echo.
echo 🌐 Application will be available at:
echo    - Frontend: http://localhost:5173
echo    - Backend API: http://localhost:3001
echo    - API Docs: http://localhost:3001/api-docs

pause