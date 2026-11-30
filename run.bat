@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 20+ from https://nodejs.org/ & pause & exit /b 1)
if not exist .env if not defined GEMINI_API_KEY powershell -NoProfile -Command "$s=Read-Host 'Gemini API key' -AsSecureString; $p=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($s); try{$env:GEMINI_API_KEY=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($p); Start-Process cmd -ArgumentList '/c timeout /t 2 ^>nul ^& start http://localhost:8080'; node server.mjs} finally{[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p)}" & exit /b
start http://localhost:8080
node server.mjs
pause
