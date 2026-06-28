@echo off
echo =======================================================
echo   BizInsight - Starting Local Development Server
echo =======================================================
echo.
echo Starting Python HTTP server on port 8000...
echo Opening http://localhost:8000/ in your default browser...
echo.

:: Launch the default browser pointing to localhost:8000
start http://localhost:8000/

:: Start Python's built-in HTTP server
python -m http.server 8000

if %ERRORLEVEL% neq 0 (
    echo.
    echo Error: Failed to start Python HTTP server.
    echo Please ensure Python is installed and added to your system's PATH.
    pause
)
