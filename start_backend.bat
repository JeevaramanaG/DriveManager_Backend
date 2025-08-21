@echo off
cd /d "%~dp0"

echo ====================================================
echo Installing backend dependencies...
echo ====================================================

call npm install

echo ====================================================
echo Starting backend server...
echo ====================================================

call npm start

pause
