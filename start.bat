@echo off
chcp 65001 >nul
title VCB Exam Prep - Local Server (Port 8080)
cd /d "%~dp0"
echo Dang khoi dong may chu VCB Exam Prep tai http://localhost:8080 ...
echo Nhan Ctrl+C trong cua so nay de tat.
start "" /b cmd /c "timeout /t 1 /nobreak >nul & start http://localhost:8080"
py -m http.server 8080
pause
