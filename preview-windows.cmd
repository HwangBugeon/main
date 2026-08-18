@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
  set "PYTHON=py -3"
) else (
  where python >nul 2>nul
  if errorlevel 1 goto :no_python
  set "PYTHON=python"
)

echo.
echo  MoaCare preview is starting...
echo  Keep this window open while reviewing the app.
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:4173'"
%PYTHON% -m http.server 4173 --bind 127.0.0.1
goto :eof

:no_python
echo Python 3 is required to run the local preview.
echo Download it from https://www.python.org/downloads/windows/
pause
exit /b 1
