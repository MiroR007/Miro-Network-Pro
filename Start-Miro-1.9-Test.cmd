@echo off
cd /d "%~dp0"
set "runtime=%USERPROFILE%\AppData\Local\MIRA-Runtime\python.exe"
if not exist "%runtime%" (
  echo Existing MIRA-Runtime not found. Use Miro-Preview.html for visual review.
  pause
  exit /b 1
)
"%runtime%" -X utf8 network.py --dev-isolated --isolated-browser
pause
