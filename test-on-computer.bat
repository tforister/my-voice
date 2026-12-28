@echo off
title My Voice test
cd /d "%~dp0"
where py >nul 2>nul && (py -3 test-on-computer.py & goto end)
where python >nul 2>nul && (python test-on-computer.py & goto end)
echo Python was not found on this computer. Install it from python.org, then try again.
:end
pause
