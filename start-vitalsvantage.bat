@echo off
echo ========================================
echo    VitalsVantage Healthcare Platform
echo ========================================
echo.
echo Starting VitalsVantage servers...
echo.

echo [1/2] Starting Backend Server...
start "VitalsVantage Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend Server...
start "VitalsVantage Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ VitalsVantage is starting up!
echo.
echo 🌐 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:3001
echo 📚 API Docs: http://localhost:3001/api-docs
echo.
echo Press any key to exit...
pause > nul