@echo off
setlocal
echo Drag the folder containing Peacock v8.11.0 onto this file.
if "%~1"=="" (
    echo No folder supplied.
    pause
    exit /b 1
)
if not exist "%~1\nodedist\node.exe" (
    echo Node runtime not found in the selected Peacock folder.
    pause
    exit /b 1
)
"%~1\nodedist\node.exe" "%~dp0install.cjs" "%~1"
set "RESULT=%ERRORLEVEL%"
pause
exit /b %RESULT%
