# Setup Inicial - AutoNexa

## 📋 Pré-requisitos

- Python 3.10+
- Node.js 18+
- Git
- PostgreSQL (recomendado) ou SQLite

## 🪟 Windows

### 1. Backend
```bash
cd backend

# Criar ambiente virtual
python -m venv venv
venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Criar .env
copy .env.example .env

# Migrations
python manage.py migrate

# Criar admin
python manage.py createsuperuser

# Rodar
python manage.py runserver
```

### 2. Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Criar .env (se necessário)
copy .env.example .env

# Rodar
npm run dev
```

## 🐧 Linux/Mac

### 1. Backend
```bash
cd backend

# Criar ambiente virtual
python3 -m venv venv
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Criar .env
cp .env.example .env

# Migrations
python manage.py migrate

# Criar admin
python manage.py createsuperuser

# Rodar
python manage.py runserver
```

### 2. Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Criar .env (se necessário)
cp .env.example .env

# Rodar
npm run dev
```

## ✅ Verificar Setup

### Backend
```bash
# Terminal 1
cd backend
source venv/bin/activate  # ou venv\Scripts\activate no Windows
python manage.py runserver
# Acesse: http://localhost:8000
```

### Frontend
```bash
# Terminal 2
cd frontend
npm run dev
# Acesse: http://localhost:5173
```

### Admin Django
```
URL: http://localhost:8000/admin/
Email: (seu email de superuser)
Senha: (sua senha)
```

## 🐳 Docker (Opcional)

```bash
cd config
docker-compose up -d
```

## 🆘 Problemas Comuns

### Python não encontrado
```bash
# Instale Python em https://python.org
# Ou use Anaconda
```

### Porta 8000 já em uso
```bash
python manage.py runserver 8001
```

### Porta 5173 já em uso
```bash
npm run dev -- --port 5174
```

### Erro de permissão no venv
```bash
# Linux/Mac
chmod +x venv/bin/activate
```

## 📝 Próximos Passos

1. Leia [Frontend Guide](FRONTEND.md)
2. Leia [Backend Guide](BACKEND.md)
3. Leia [API Documentation](API.md)
4. Configure [Segurança](SECURITY.md)
