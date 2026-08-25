#!/bin/bash
# Script para rodar o backend em desenvolvimento

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}=== AutoNexa Backend Setup ===${NC}\n"

# Verificar Python
echo -e "${YELLOW}Verificando Python...${NC}"
python --version

# Criar ambiente virtual
if [ ! -d "venv" ]; then
    echo -e "${YELLOW}Criando ambiente virtual...${NC}"
    python -m venv venv
fi

# Ativar ambiente
echo -e "${YELLOW}Ativando ambiente...${NC}"
source venv/Scripts/activate

# Instalar dependências
echo -e "${YELLOW}Instalando dependências...${NC}"
pip install -r requirements.txt

# Migrations
echo -e "${YELLOW}Executando migrations...${NC}"
python manage.py migrate

# Rodar servidor
echo -e "${GREEN}✓ Backend pronto!${NC}"
echo -e "${GREEN}Iniciando servidor...${NC}\n"
python manage.py runserver
