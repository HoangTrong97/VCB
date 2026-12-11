@echo off
title VCB Exam Prep - Local Server
cd /d "%~dp0"
echo Dang khoi dong may chu cuc bo tai http://localhost:8000 ...
start "" http://localhost:8000
python -m http.server 8000
pause
