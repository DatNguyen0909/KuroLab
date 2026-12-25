@echo off
set ELECTRON_RUN_AS_NODE=1
"%LOCALAPPDATA%\Programs\antigravity\Antigravity.exe" "%~dp0build_bundle.js"
if exist "%LOCALAPPDATA%\KuroLab\" (
    copy /y "%~dp0clean_bundle.js" "%LOCALAPPDATA%\KuroLab\clean_bundle.js" >nul
    copy /y "%~dp0repack_asar.js" "%LOCALAPPDATA%\KuroLab\repack_asar.js" >nul
)
"%LOCALAPPDATA%\Programs\antigravity\Antigravity.exe" "%~dp0repack_asar.js" --install
echo =======================================================
echo   SUCCESS! KuroLab Custom Theme Installed & Synced!
echo =======================================================
pause
