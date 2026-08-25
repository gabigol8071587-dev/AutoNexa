# Configuração do Projeto - AutoNexa

## Estrutura de Pastas

```
AUTONEXA/
│
├── 📁 frontend/                 # React + Vite + TypeScript
│   ├── src/
│   │   ├── app/                 # Componentes globais
│   │   ├── pages/               # Páginas (criar)
│   │   ├── components/          # Componentes reutilizáveis
│   │   ├── services/            # API calls (criar)
│   │   ├── context/             # Context API (criar)
│   │   ├── hooks/               # Custom hooks (criar)
│   │   ├── types/               # TypeScript types (criar)
│   │   ├── styles/              # CSS global
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── .env.example
│   └── README.md
│
├── 📁 backend/                  # Django + DRF + JWT
│   ├── src/
│   │   ├── config/
│   │   │   ├── settings.py
│   │   │   ├── urls.py
│   │   │   ├── api_urls.py
│   │   │   ├── middleware.py
│   │   │   └── wsgi.py
│   │   │
│   │   └── apps/
│   │       ├── users/           # Autenticação
│   │       ├── core/            # Lógica principal
│   │       └── (adicionar mais apps)
│   │
│   ├── tests/                   # Testes
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
│
├── 📁 docs/                     # Documentação
│   ├── SETUP.md                 # Setup inicial
│   ├── FRONTEND.md              # Guia frontend
│   ├── BACKEND.md               # Guia backend
│   ├── API.md                   # API docs
│   ├── SECURITY.md              # Segurança
│   ├── DEPLOYMENT.md            # Deploy
│   └── SCRIPTS.md               # Scripts
│
├── 📁 config/                   # Configurações
│   ├── .env.example             # Variables exemplo
│   ├── docker-compose.yml       # Docker compose
│   └── nginx.conf               # Nginx (produção)
│
├── 📁 scripts/                  # Automação
│   ├── setup.sh                 # Setup Linux/Mac
│   ├── setup.bat                # Setup Windows
│   ├── dev.sh                   # Dev Linux/Mac
│   ├── dev.bat                  # Dev Windows
│   └── deploy.sh                # Deploy
│
├── 📄 README.md                 # Documentação principal
├── 📄 .gitignore                # Git ignore
└── 📄 package.json              # Root package.json (workspace)
```

## 🎯 Fluxo de Desenvolvimento

### 1. Setup Inicial
```bash
# Windows
scripts\setup.bat

# Linux/Mac
bash scripts/setup.sh
```

### 2. Desenvolvimento
```bash
# Windows
scripts\dev.bat

# Linux/Mac
bash scripts/dev.sh
```

### 3. Adicionar Feature
- Criar branch: `git checkout -b feature/minha-feature`
- Desenvolver em frontend e/ou backend
- Testes
- Commit: `git commit -m "feat: descrição"`
- Push: `git push origin feature/minha-feature`
- Pull Request

## 🚀 Deployment

```bash
bash scripts/deploy.sh
```

## 📝 Convenções

### Git Commits
```
feat: nova funcionalidade
fix: correção de bug
docs: documentação
style: formatação
refactor: refatoração
test: testes
chore: tarefas
```

### Branches
```
main                    # Produção
develop                 # Desenvolvimento
feature/nome            # Feature
bugfix/nome             # Bug fix
hotfix/nome             # Hotfix crítico
```

### Nomear Arquivos
```
# Components React
UserProfile.tsx
LoginForm.tsx

# Models Django
user_profile.py (snake_case)

# Utility functions
formatDate.ts (camelCase)
```

## 🔐 Segurança

- Nunca commit `.env`
- Usar secrets em CI/CD
- Validar inputs frontend e backend
- HTTPS em produção
- Rate limiting
- CORS configurado

## 📊 Performance

- Frontend: Build com Vite
- Backend: Gunicorn + Nginx
- Cache: Redis (adicionar depois)
- CDN: CloudFlare (adicionar depois)
- Database: PostgreSQL

## 🧪 Testes

```bash
# Backend
cd backend
python manage.py test

# Frontend
cd frontend
npm run test
```

## 📚 Documentação

- Manter atualizada em `docs/`
- Comentários em código complexo
- README em cada app

## ✅ Checklist Before Deploy

- [ ] Testes passando
- [ ] Sem console logs
- [ ] Build minificado
- [ ] Secrets configurados
- [ ] Database backup
- [ ] SSL certificado
- [ ] DNS apontando
- [ ] Email configurado
- [ ] Monitoring setup
