#!/bin/bash
# AutoNexa Dev Script - Linux/Mac
# Execute: bash scripts/dev.sh

echo ""
echo "============================================"
echo "   AutoNexa - Desenvolvimento (Linux/Mac)"
echo "============================================"
echo ""

# Verificar que estamos na pasta certa
if [ ! -f "backend/manage.py" ]; then
    echo "ERRO: Execute este script da pasta raiz do projeto!"
    exit 1
fi

echo "Iniciando aplicacoes..."
echo ""

# Backend
echo "[Backend] Iniciando em http://localhost:8000..."
cd backend
source venv/bin/activate
python manage.py runserver &
BACKEND_PID=$!

sleep 2

# Frontend
echo "[Frontend] Iniciando em http://localhost:5173..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "============================================"
echo "   ✓ Ambas aplicacoes iniciadas!"
echo "============================================"
echo ""
echo "URLs:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   Admin:    http://localhost:8000/admin"
echo ""
echo "Para parar: Pressione Ctrl+C"
echo ""

# Keep running
wait $BACKEND_PID $FRONTEND_PID
