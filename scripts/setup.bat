@echo off
REM AutoNexa Setup Script - Windows
REM Execute este arquivo para fazer setup inicial do projeto

setlocal enabledelayedexpansion

echo.
echo ============================================
echo   AutoNexa - Setup Inicial (Windows)
echo ============================================
echo.

REM Verificar Python
echo Verificando Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Python nao encontrado!
    echo Instale em https://python.org
    pause
    exit /b 1
)

REM Verificar Node
echo Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Node.js nao encontrado!
    echo Instale em https://nodejs.org
    pause
    exit /b 1
)

echo ✓ Python e Node.js encontrados
echo.

REM Backend
echo ========== BACKEND ==========
echo.
cd backend

echo [1/5] Criando ambiente virtual...
python -m venv venv
if errorlevel 1 (
    echo ERRO: Falha ao criar venv
    pause
    exit /b 1
)

echo [2/5] Ativando ambiente...
call venv\Scripts\activate.bat

echo [3/5] Instalando dependências...
pip install -r requirements.txt
if errorlevel 1 (
    echo ERRO: Falha ao instalar dependências
    pause
    exit /b 1
)

echo [4/5] Configurando .env...
if not exist ".env" (
    copy .env.example .env
    echo   ⚠️  Edite backend\.env com suas configuracoes!
)

echo [5/5] Executando migrations...
python manage.py migrate
if errorlevel 1 (
    echo ERRO: Falha nas migrations
    pause
    exit /b 1
)

cd ..
echo ✓ Backend configurado!
echo.

REM Frontend
echo ========== FRONTEND ==========
echo.
cd frontend

echo [1/2] Instalando dependências...
call npm install
if errorlevel 1 (
    echo ERRO: Falha ao instalar npm packages
    pause
    exit /b 1
)

echo [2/2] Configurando .env...
if not exist ".env.local" (
    if exist ".env.example" (
        copy .env.example .env.local
    )
)

cd ..
echo ✓ Frontend configurado!
echo.

echo ============================================
echo   ✓ Setup Concluído!
echo ============================================
echo.
echo Próximos passos:
echo.
echo 1. Edite as configuracoes:
echo    - backend\.env (banco de dados, etc)
echo.
echo 2. Criar superuser (admin):
echo    cd backend
echo    venv\Scripts\activate
echo    python manage.py createsuperuser
echo.
echo 3. Rodar em desenvolvimento:
echo    scripts\dev.bat
echo.
echo 4. URLs importantes:
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:8000
echo    Admin:    http://localhost:8000/admin
echo.
pause
