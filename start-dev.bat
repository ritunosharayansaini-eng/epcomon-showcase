@echo off
echo ============================================
echo   EPCOMON Showcase - Local Development
echo ============================================
echo.

echo Checking if Node.js is installed...
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo Then restart this script.
    pause
    exit /b 1
)

echo Node.js found! Version:
node --version
echo.

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

echo Starting development server...
echo.
echo The application will open at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
npm run dev

pause