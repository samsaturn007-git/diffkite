@echo off
setlocal
pushd "%~dp0"
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)" 2>nul
if errorlevel 1 (
  echo Install Node.js 24 or newer, then run this installer again.
  pause
  exit /b 1
)
git --version >nul 2>&1
if errorlevel 1 (
  echo Install Git, then run this installer again.
  pause
  exit /b 1
)
node dist\cli.mjs setup
set result=%errorlevel%
popd
pause
exit /b %result%
