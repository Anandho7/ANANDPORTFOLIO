@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

title ANANDH M Portfolio Local Server Launcher

echo =========================================================
echo   ANANDH M PCB PORTFOLIO - LOCALHOST SERVER LAUNCHER
echo =========================================================
echo.

if exist "%~dp0node-bin\node.exe" (
    echo [1/3] Portable Node.js detected at node-bin\node.exe
    goto RUN_SERVER
)

echo [1/3] Portable Node.js not found. Downloading standalone node.exe...
if not exist "%~dp0node-bin" mkdir "%~dp0node-bin"

powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; $url='https://nodejs.org/dist/v20.15.1/win-x64/node.exe'; $output='%~dp0node-bin\node.exe'; Write-Host 'Downloading standalone node.exe...'; Invoke-WebRequest -Uri $url -OutFile $output;"

if not exist "%~dp0node-bin\node.exe" (
    echo.
    echo [WARNING] Could not download node.exe automatically.
    echo Checking if system Node.js is installed...
    where node >nul 2>nul
    if !errorlevel! neq 0 (
        echo [INFO] Opening index.html directly in browser...
        start "" "index.html"
        pause
        exit /b 0
    ) else (
        set "NODE_CMD=node"
        goto START_SERVER
    )
)

:RUN_SERVER
set "NODE_CMD=%~dp0node-bin\node.exe"

:START_SERVER
echo.
echo [2/3] Starting local HTTP server on http://localhost:3000 ...
echo [3/3] Launching browser...
echo.
echo SUCCESS! Server is running at http://localhost:3000
echo Press Ctrl+C or close this window to stop the server.
echo =========================================================
echo.

start "" "http://localhost:3000"
"%NODE_CMD%" server.js

pause
