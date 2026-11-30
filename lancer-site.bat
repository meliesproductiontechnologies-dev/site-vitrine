@echo off
cd /d "%~dp0"
echo Site Melies : http://localhost:8080  (Ctrl+C pour arreter)
start "" http://localhost:8080
(python -m http.server 8080 || py -m http.server 8080 || npx serve -l 8080 .)
pause
