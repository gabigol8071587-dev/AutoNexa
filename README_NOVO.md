# AUTONEXA - Projeto Full Stack

Estrutura de **Monorepo** profissional com frontend (React) e backend (Django).

```
AUTONEXA/
├── 📁 frontend/              # Aplicação React
│   ├── src/                 # Código fonte
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
│
├── 📁 backend/              # API Django
│   ├── src/                 # Código fonte
│   │   ├── config/          # Configurações Django
│   │   ├── apps/            # Aplicações
│   │   │   ├── users/
│   │   │   └── core/
│   │   └── manage.py
│   ├── tests/               # Testes
│   ├── requirements.txt
│   ├── .env.example
│   └── ...
│
├── 📁 docs/                 # Documentação
│   ├── SETUP.md             # Instruções de setup
│   ├── API.md               # Documentação da API
│   ├── FRONTEND.md          # Guia do frontend
│   ├── BACKEND.md           # Guia do backend
│   ├── SECURITY.md          # Segurança
│   └── DEPLOYMENT.md        # Deploy
│
├── 📁 config/               # Configurações compartilhadas
│   ├── docker-compose.yml   # Docker compose
│   ├── .env.example         # Variables de ambiente
│   └── nginx.conf           # Nginx (produção)
│
├── 📁 scripts/              # Scripts de automação
│   ├── setup.sh             # Setup Linux/Mac
│   ├── setup.bat            # Setup Windows
│   ├── dev.sh               # Rodar ambos em dev
│   └── deploy.sh            # Deploy
│
└── 📄 README.md             # Documentação principal
```

## 🚀 Quick Start

```bash
# Windows
scripts\setup.bat

# Linux/Mac
bash scripts/setup.sh

# Rodar ambas aplicações
bash scripts/dev.sh
```

## 📚 Documentação

- [Setup Inicial](docs/SETUP.md)
- [Frontend](docs/FRONTEND.md)
- [Backend](docs/BACKEND.md)
- [API](docs/API.md)
- [Segurança](docs/SECURITY.md)
- [Deploy](docs/DEPLOYMENT.md)

## 🏗️ Estrutura

### Frontend
- React 18 + TypeScript
- Vite para build rápido
- 30+ componentes UI
- Tailwind CSS

### Backend
- Django 4.2
- Django REST Framework
- JWT com refresh tokens
- PostgreSQL/SQLite

## 🔐 Segurança

- ✅ JWT Authentication
- ✅ Role-based Access Control
- ✅ CORS Configuration
- ✅ Audit Logging
- ✅ Environment Variables

## 📞 Suporte

Consulte a documentação em `docs/` para mais detalhes.
