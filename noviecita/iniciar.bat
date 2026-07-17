@echo off
chcp 65001 >nul
title Un date especial - Noviecita
cd /d "%~dp0"

echo.
echo   ============================================
echo      Un date especial - iniciando proyecto
echo   ============================================
echo.

REM --- Verifica que Node.js este instalado ---
where node >nul 2>nul
if errorlevel 1 (
  echo   [X] No se encontro Node.js.
  echo       Descargalo en: https://nodejs.org
  echo.
  pause
  exit /b 1
)

REM --- Instala dependencias solo si faltan ---
if not exist "node_modules" (
  echo   [*] Instalando dependencias por primera vez...
  echo       (esto puede tardar un minuto^)
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo   [X] Fallo la instalacion de dependencias.
    pause
    exit /b 1
  )
  echo.
)

REM --- Libera el puerto 3001 si quedó un servidor colgado de antes ---
echo   [*] Liberando el puerto 3001 (por si quedó algo abierto)...
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 3001 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }" >nul 2>nul

echo   [*] Abriendo el navegador en http://localhost:3001
echo   [*] Para detener el servidor: cierra esta ventana o pulsa Ctrl+C
echo.

REM --- Abre el navegador tras unos segundos, mientras arranca el servidor ---
start "" cmd /c "timeout /t 6 /nobreak >nul & start "" http://localhost:3001"

REM --- Levanta el servidor de desarrollo en el puerto 3001 ---
call npm run dev -- -p 3001

echo.
echo   Servidor detenido.
pause
