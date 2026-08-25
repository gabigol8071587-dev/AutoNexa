# Scripts de Automação - AutoNexa

## 🪟 Windows

### setup.bat - Setup Inicial

```batch
@echo off
setlocal enabledelayedexpansion

echo.
echo ============ AutoNexa Setup ============
echo.

REM Backend
echo [Backend] Criando ambiente...
cd backend
python -m venv venv
call venv\Scripts\activate.bat

echo [Backend] Instalando dependências...
pip install -r requirements.txt

echo [Backend] Configurando .env...
if not exist ".env" (
    copy .env.example .env
    echo AVISO: Edite backend\.env com suas configurações!
)

echo [Backend] Migrations...
python manage.py migrate

cd ..

REM Frontend
echo.
echo [Frontend] Instalando dependências...
cd frontend
call npm install

echo [Frontend] Configurando .env...
if not exist ".env.local" (
    if exist ".env.example" copy .env.example .env.local
)

cd ..

echo.
echo ✓ Setup concluído!
echo.
echo Próximos passos:
echo 1. Edite backend\.env (banco de dados, etc)
echo 2. Execute: python manage.py createsuperuser
echo 3. Rode o script dev.bat para iniciar ambas aplicações
echo.
```

### dev.bat - Rodar em Desenvolvimento

```batch
@echo off

echo [Frontend] Iniciando em http://localhost:5173
start cmd /k "cd frontend && npm run dev"

timeout /t 2

echo [Backend] Iniciando em http://localhost:8000
start cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

echo.
echo ✓ Ambas aplicações iniciadas!
echo   Frontend: http://localhost:5173
echo   Backend: http://localhost:8000
echo   Admin: http://localhost:8000/admin
echo.
```

## 🐧 Linux/Mac

### setup.sh - Setup Inicial

```bash
#!/bin/bash

set -e  # Exit on error

echo ""
echo "========== AutoNexa Setup =========="
echo ""

# Backend
echo "[Backend] Criando ambiente..."
cd backend
python3 -m venv venv
source venv/bin/activate

echo "[Backend] Instalando dependências..."
pip install -r requirements.txt

echo "[Backend] Configurando .env..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "AVISO: Edite backend/.env com suas configurações!"
fi

echo "[Backend] Migrations..."
python manage.py migrate

cd ..

# Frontend
echo ""
echo "[Frontend] Instalando dependências..."
cd frontend
npm install

echo "[Frontend] Configurando .env..."
if [ ! -f ".env.local" ] && [ -f ".env.example" ]; then
    cp .env.example .env.local
fi

cd ..

echo ""
echo "✓ Setup concluído!"
echo ""
echo "Próximos passos:"
echo "1. Edite backend/.env (banco de dados, etc)"
echo "2. Execute: cd backend && source venv/bin/activate && python manage.py createsuperuser"
echo "3. Execute: bash scripts/dev.sh para iniciar ambas aplicações"
echo ""
```

### dev.sh - Rodar em Desenvolvimento

```bash
#!/bin/bash

echo "[Frontend] Iniciando em http://localhost:5173"
(cd frontend && npm run dev) &
FRONTEND_PID=$!

sleep 2

echo "[Backend] Iniciando em http://localhost:8000"
(cd backend && source venv/bin/activate && python manage.py runserver) &
BACKEND_PID=$!

echo ""
echo "✓ Ambas aplicações iniciadas!"
echo "   Frontend: http://localhost:5173"
echo "   Backend: http://localhost:8000"
echo "   Admin: http://localhost:8000/admin"
echo ""
echo "Para parar: Ctrl+C"
echo ""

# Keep script running
wait
```

## 📦 Gerenciar Dependências

### Atualizar Backend
```bash
cd backend
source venv/bin/activate
pip install --upgrade -r requirements.txt
pip freeze > requirements.txt
```

### Atualizar Frontend
```bash
cd frontend
npm update
npm audit fix
```

## 🚀 Deploy

### Build Frontend
```bash
cd frontend
npm run build
# Gera em frontend/dist/
```

### Collectstatic Backend
```bash
cd backend
source venv/bin/activate
python manage.py collectstatic --noinput
```

## 🧹 Limpeza

### Remover node_modules
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Remover venv
```bash
cd backend
rm -rf venv
python -m venv venv
source venv/bin/activate  # ou venv\Scripts\activate
pip install -r requirements.txt
```

## 🐳 Docker

```bash
# Build
docker-compose build

# Rodar
docker-compose up

# Parar
docker-compose down
```
