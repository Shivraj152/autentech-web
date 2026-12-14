@echo off
title AutenTech Website Server (http://localhost:3000)
cd /d "%~dp0"
echo Starting AutenTech server on http://localhost:3000 ...
start "" "http://localhost:3000"
npx.cmd next start -p 3000
pause
