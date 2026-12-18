@echo off
cd /d "%~dp0"
set "runtime=%LOCALAPPDATA%\MIRA-Runtime\python.exe"
if not exist "%runtime%" set "runtime=python"
"%runtime%" network.py
if errorlevel 1 pause
