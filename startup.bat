@echo off
REM Startup script for Meetoxx Application on Windows

echo.
echo ===================================
echo   MEETOXX - STARTUP SCRIPT
echo ===================================
echo.

echo [1/4] Checking Node.js...
node --version > nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not installed! Please install it first.
    pause
    exit /b 1
)
echo ✅ Node.js found

echo.
echo [2/4] Installing Backend Dependencies...
cd backend
call npm install
echo ✅ Backend dependencies installed

echo.
echo [3/4] Installing Frontend Dependencies...
cd ..\meetoxx
call npm install
echo ✅ Frontend dependencies installed

echo.
echo ===================================
echo   SERVERS STARTING...
echo ===================================
echo.
echo 🔌 Backend:  http://localhost:3001
echo 📱 Frontend: http://localhost:5173
echo.

echo Starting Backend (in background)...
cd ..\backend
start "Meetoxx Backend" cmd /k "npm run dev"

timeout /t 3 /nobreak

echo Starting Frontend...
cd ..\meetoxx
call npm run dev

pause
