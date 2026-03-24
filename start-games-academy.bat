@echo off
title Games Academy 2026 - Server Start

echo ==========================================
echo   GAMES ACADEMY 2026 - STARTING SITE
echo ==========================================
echo.

:: 1. Check if Node.js is already in PATH
where node >nul 2>nul
if %errorlevel% equ 0 (
    echo [INFO] Using system Node.js
    goto :START_SERVER
)

:: 2. Check for portable Node.js in AppData (your old path)
set "PORTABLE_NODE_APPDATA=C:\Users\denis.shumeyko\AppData\Local\nodejs-portable\node-v22.14.0-win-x64"
if exist "%PORTABLE_NODE_APPDATA%\node.exe" (
    set "PATH=%PORTABLE_NODE_APPDATA%;%PATH%"
    echo [INFO] Using portable Node.js from AppData
    goto :START_SERVER
)

:: 3. Check for portable Node.js in project folder (if you copy it there)
set "LOCAL_NODE=%~dp0.local-node"
if exist "%LOCAL_NODE%\node.exe" (
    set "PATH=%LOCAL_NODE%;%PATH%"
    echo [INFO] Using local Node.js from project folder
    goto :START_SERVER
)

:: If not found anywhere
echo [ERROR] Node.js not found!
echo.
echo Please do one of the following:
echo 1. Install Node.js from https://nodejs.org/ (Recommended)
echo 2. OR copy your portable Node.js folder to this project and rename it to ".local-node"
echo.
echo After installation, RESTART your computer.
echo.
pause
exit /b

:START_SERVER
echo [1/2] Checking dependencies...
if not exist "node_modules" (
    echo node_modules folder not found. Installing dependencies...
    call npm install
)

echo.
echo [2/2] Starting development server...
echo.
echo Site will be available at: http://localhost:5173
echo.
echo (Press Ctrl+C to stop the server)
echo.

call npm run dev

pause
