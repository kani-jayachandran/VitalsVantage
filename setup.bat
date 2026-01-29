@echo off
echo ========================================
echo VitalsVantage Setup Script
echo ========================================

echo.
echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Start MongoDB (if not using Docker)
echo 2. Run: npm run dev
echo.
echo Or use Docker:
echo docker-compose up -d
echo.
echo Default credentials:
echo Doctor: doctor@vitalsvantage.com / doctor123
echo Admin: admin@vitalsvantage.com / admin123
echo.
pause