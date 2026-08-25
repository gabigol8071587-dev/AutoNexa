@echo off
REM Script para rodar o backend em desenvolvimento (Windows)

setlocal enabledelayedexpansion

echo.
echo ================ AutoNexa Backend Setup ================
echo.

REM Verificar Python
echo Verificando Python...
python --version

REM Criar ambiente virtual
if not exist "venv" (
    echo Criando ambiente virtual...
    python -m venv venv
)

REM Ativar ambiente
echo Ativando ambiente...
call venv\Scripts\activate.bat

REM Instalar dependências
echo Instalando dependências...
pip install -r requirements.txt

REM Migrations
echo Executando migrations...
python manage.py migrate

REM Rodar servidor
echo.
echo ✓ Backend pronto!
echo Iniciando servidor...
echo.
python manage.py runserver
