@echo off
chcp 65001 >nul
title Publicar - construir sitio estatico
cd /d "%~dp0"

echo.
echo   ============================================
echo      Construyendo el sitio para Vercel
echo   ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo   [X] No se encontro Node.js. Descargalo en https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo   [*] Instalando dependencias...
  call npm install
)

echo   [*] Generando la carpeta "out"...
call npm run build
if errorlevel 1 (
  echo.
  echo   [X] Fallo el build.
  pause
  exit /b 1
)

echo.
echo   ============================================
echo      LISTO! Se genero la carpeta "out"
echo   ============================================
echo.
echo   Ahora arrastra la carpeta "out" a Vercel:
echo     1) Entra a  https://vercel.com/new
echo     2) Arrastra la carpeta "out" a la zona de deploy
echo   (o usa la CLI:  npx vercel deploy --prod out  )
echo.
echo   Abriendo la carpeta "out" en el Explorador...
start "" explorer "%~dp0out"
echo.
pause
