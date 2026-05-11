@echo off
cd /d "%~dp0"
echo Starting GitHub Code Guide local runner...
echo.
echo Keep this window open while using one-click run.
echo Projects will be saved under:
echo D:\codex git\github-runner-projects
echo.
py -3 local-runner\server.py
if errorlevel 1 python local-runner\server.py
pause
