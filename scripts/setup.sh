#!/bin/bash
# AutoNexa Setup Script - Linux/Mac
# Execute: bash scripts/setup.sh

set -e  # Exit on error

echo ""
echo "============================================"
echo "   AutoNexa - Setup Inicial (Linux/Mac)"
echo "============================================"
echo ""

# Verificar Python
echo "Verificando Python..."
if ! command -v python3 &> /dev/null; then
    echo "ERRO: Python3 não encontrado!"
    echo "Instale em https://python.org"
    exit 1
fi

# Verificar Node
echo "Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERRO: Node.js não encontrado!"
    echo "Instale em https://nodejs.org"
    exit 1
fi

python3 --version
node --version
echo "✓ Python e Node.js encontrados"
echo ""

# Backend
echo "========== BACKEND =========="
echo ""
cd backend

echo "[1/5] Criando ambiente virtual..."
python3 -m venv venv

echo "[2/5] Ativando ambiente..."
source venv/bin/activate

echo "[3/5] Instalando dependências..."
pip install -r requirements.txt

echo "[4/5] Configurando .env..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "   ⚠️  Edite backend/.env com suas configurações!"
fi

echo "[5/5] Executando migrations..."
python manage.py migrate

cd ..
echo "✓ Backend configurado!"
echo ""

# Frontend
echo "========== FRONTEND =========="
echo ""
cd frontend

echo "[1/2] Instalando dependências..."
npm install

echo "[2/2] Configurando .env..."
if [ ! -f ".env.local" ] && [ -f ".env.example" ]; then
    cp .env.example .env.local
fi

cd ..
echo "✓ Frontend configurado!"
echo ""

echo "============================================"
echo "   ✓ Setup Concluído!"
echo "============================================"
echo ""
echo "Próximos passos:"
echo ""
echo "1. Edite as configurações:"
echo "   - backend/.env (banco de dados, etc)"
echo ""
echo "2. Criar superuser (admin):"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python manage.py createsuperuser"
echo ""
echo "3. Rodar em desenvolvimento:"
echo "   bash scripts/dev.sh"
echo ""
echo "4. URLs importantes:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   Admin:    http://localhost:8000/admin"
echo ""
