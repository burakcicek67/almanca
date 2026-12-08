@echo off
rem Almanca uygulamasini bu bilgisayarda baslatir: yerel sunucuyu acar ve tarayicida gosterir.
cd /d "%~dp0"
start "" http://localhost:8321/
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\serve.ps1"
