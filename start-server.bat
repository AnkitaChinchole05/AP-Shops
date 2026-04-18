@echo off
echo Checking for Node.js or Python to start the server...
echo.

WHERE npx >nul 2>nul
IF %ERRORLEVEL% EQU 0 (
    echo Node.js found! Starting local server on http://localhost:3000...
    npx serve
    pause
    exit /b
)

WHERE python >nul 2>nul
IF %ERRORLEVEL% EQU 0 (
    echo Python found! Starting local server on http://localhost:8000...
    python -m http.server 8000
    pause
    exit /b
)

echo Could not find Node.js or Python installed on your system.
echo Please install one of them to run a local web server.
pause
