@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Mug
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js saknas. Installera LTS-versionen fran https://nodejs.org och dubbelklicka sedan pa start.bat igen.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installerar paket forsta gangen, det tar en liten stund...
  call npm install
  if errorlevel 1 (
    echo Installationen misslyckades.
    pause
    exit /b 1
  )
)
if exist "public\assets\exhibits\.placeholders" (
  echo Hamtar CC0-konstverken till galleriet...
  call node scripts\fetch-exhibits.mjs
)
echo Startar sajten pa http://localhost:5173 ...
call npm run dev -- --open
pause
