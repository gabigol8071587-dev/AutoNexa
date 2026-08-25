@echo off
REM AutoNexa Dev Script - Windows
REM Roda frontend e backend simultaneamente

echo.
echo ============================================
echo   AutoNexa - Desenvolvimento (Windows)
echo ============================================
echo.

REM Verificar que estamos na pasta certa
if not exist "backend\manage.py" (
    echo ERRO: Execute este script da pasta raiz do projeto!
    pause
    exit /b 1
)

echo Iniciando aplicacoes...
echo.

REM Frontend
echo [Frontend] Iniciando em http://localhost:5173...
start cmd /k "cd frontend && npm run dev"

REM Wait a bit before starting backend
timeout /t 3 /nobreak

REM Backend
echo [Backend] Iniciando em http://localhost:8000...
start cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

echo.
echo ============================================
echo   ✓ Ambas aplicacoes iniciadas!
echo ============================================
echo.
echo URLs:
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:8000
echo   Admin:    http://localhost:8000/admin
echo.
echo Para parar: Feche as duas janelas de terminal
echo.
