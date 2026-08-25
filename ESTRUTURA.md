```
AUTONEXA/
│
├── 📁 frontend/                         # React + TypeScript + Vite
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   └── components/
│   │   │       ├── figma/
│   │   │       └── ui/                  (30+ componentes UI)
│   │   ├── pages/                       (criar conforme necessário)
│   │   ├── services/                    (API calls)
│   │   ├── context/                     (Auth, etc)
│   │   ├── hooks/                       (Custom hooks)
│   │   ├── types/                       (TypeScript types)
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── tailwind.css
│   │   │   ├── theme.css
│   │   │   └── fonts.css
│   │   └── main.tsx
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── 📁 backend/                          # Django + DRF + PostgreSQL
│   ├── src/
│   │   ├── config/
│   │   │   ├── __init__.py
│   │   │   ├── settings.py
│   │   │   ├── urls.py
│   │   │   ├── api_urls.py
│   │   │   ├── middleware.py
│   │   │   └── wsgi.py
│   │   │
│   │   └── apps/
│   │       ├── __init__.py
│   │       ├── users/
│   │       │   ├── __init__.py
│   │       │   ├── models.py            (User, RefreshToken)
│   │       │   ├── views.py
│   │       │   ├── serializers.py
│   │       │   ├── permissions.py
│   │       │   ├── urls.py
│   │       │   ├── admin.py
│   │       │   ├── apps.py
│   │       │   └── tests.py
│   │       │
│   │       └── core/
│   │           ├── __init__.py
│   │           ├── models.py            (ClientProfile, AuditLog)
│   │           ├── views.py
│   │           ├── serializers.py
│   │           ├── urls_public.py
│   │           ├── urls_admin.py
│   │           ├── admin.py
│   │           ├── apps.py
│   │           └── tests.py
│   │
│   ├── tests/
│   │   ├── test_auth.py
│   │   ├── test_users.py
│   │   └── test_core.py
│   │
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   └── README.md
│
├── 📁 docs/                             # Documentação
│   ├── SETUP.md                         # Setup inicial completo
│   ├── FRONTEND.md                      # Guia React
│   ├── BACKEND.md                       # Guia Django
│   ├── API.md                           # Documentação da API
│   ├── SECURITY.md                      # Segurança
│   ├── DEPLOYMENT.md                    # Deploy + Docker + CI/CD
│   └── SCRIPTS.md                       # Scripts disponíveis
│
├── 📁 config/                           # Configurações Compartilhadas
│   ├── .env.example
│   ├── docker-compose.yml
│   └── nginx.conf
│
├── 📁 scripts/                          # Automação
│   ├── setup.sh                         (Setup Linux/Mac)
│   ├── setup.bat                        (Setup Windows)
│   ├── dev.sh                           (Dev Linux/Mac)
│   ├── dev.bat                          (Dev Windows)
│   └── deploy.sh                        (Deploy)
│
├── 📄 README.md                         # Visão geral
├── 📄 CONFIG.md                         # Configuração do projeto
├── 📄 .gitignore                        # Git ignore
└── 📄 package.json                      # Root workspace (opcional)


═══════════════════════════════════════════════════════════════════════════════

FLUXO DE REQUISIÇÃO

┌─────────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (React + Vite)                            │
│ http://localhost:5173                                                       │
│  ├─ Componentes UI (30+ prontos)                                           │
│  ├─ Services (API calls)                                                   │
│  ├─ Context (Auth, etc)                                                    │
│  └─ Pages (Login, Dashboard, Admin, etc)                                   │
└─────────────────────────────────────────────────────────────────────────────┘
              │
              │ Requisição HTTP/JSON
              │ Authorization: Bearer <token>
              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      NGINX (Proxy Reverso)                                   │
│ http://localhost:80                                                         │
│  ├─ /api/* → Backend                                                        │
│  ├─ /admin/* → Backend                                                      │
│  ├─ /static/* → Static files                                               │
│  ├─ /media/* → Media files                                                 │
│  └─ /* → Frontend (SPA)                                                     │
└─────────────────────────────────────────────────────────────────────────────┘
              │
              ├─────────────────┬──────────────────┐
              │                 │                  │
              ▼                 ▼                  ▼
┌──────────────────────┐   ┌──────────────────┐  ┌────────────────┐
│   Backend API        │   │  Static Files    │  │  Media Files   │
│ (Django + DRF)       │   │                  │  │                │
│ :8000/api/v1/        │   │  /static/        │  │  /media/       │
└──────────────────────┘   └──────────────────┘  └────────────────┘
              │
              ├─────────────────┬──────────────────┬───────────────┐
              │                 │                  │               │
              ▼                 ▼                  ▼               ▼
         ┌─────────┐      ┌─────────┐       ┌──────────┐    ┌──────────┐
         │ Authen. │      │ Usuarios│       │  Core    │    │  Audit   │
         │ JWT     │      │ RBAC    │       │ Profile  │    │  Logs    │
         │ (Users) │      │ (Perms) │       │  (Data)  │    │ (Events) │
         └─────────┘      └─────────┘       └──────────┘    └──────────┘
              │                                       │
              └───────────────┬───────────────────────┘
                              │
                              ▼
                   ┌──────────────────────┐
                   │   PostgreSQL         │
                   │                      │
                   │  - Users            │
                   │  - Profiles         │
                   │  - Audit Logs       │
                   │  - Custom data      │
                   └──────────────────────┘


═══════════════════════════════════════════════════════════════════════════════

FLUXO DE LOGIN

1. Usuário preenche email/senha no frontend
   ↓
2. Frontend envia POST /api/v1/auth/login/
   ↓
3. Backend valida credenciais
   ↓
4. Django cria JWT tokens
   ├─ access_token (24h)
   └─ refresh_token (7 dias)
   ↓
5. Backend retorna tokens + user info
   ↓
6. Frontend salva tokens em localStorage
   ├─ access_token → usado em cada requisição
   ├─ refresh_token → renovar quando expirar
   └─ user info → dados do usuário
   ↓
7. Frontend faz requisições com Authorization header
   Authorization: Bearer <access_token>
   ↓
8. Backend valida token e processa requisição
   ├─ Token válido? ✓ Processa
   └─ Token expirado? Retorna 401
   ↓
9. Se expirado, frontend faz POST /api/v1/auth/refresh/
   com refresh_token
   ↓
10. Backend gera novo access_token
   ↓
11. Frontend atualiza access_token e refaz requisição


═══════════════════════════════════════════════════════════════════════════════

PERMISSÕES POR ROTA

Pública (sem autenticação):
  ✓ POST   /api/v1/auth/login/
  ✓ POST   /api/v1/auth/users/
  ✓ GET    /api/v1/public/*

Autenticado (qualquer role):
  ✓ GET    /api/v1/auth/users/me/
  ✓ POST   /api/v1/auth/users/change_password/
  ✓ GET    /api/v1/admin/profiles/

Admin Apenas:
  ✓ GET    /api/v1/auth/users/
  ✓ GET    /api/v1/admin/audit-logs/


═══════════════════════════════════════════════════════════════════════════════

ROLES (Papéis)

┌──────────────────────────────────────────────────────────────────────────┐
│ CLIENT                                                                     │
│ ├─ Ver próprio perfil                                                    │
│ ├─ Alterar própria senha                                                │
│ ├─ Ver dados públicos                                                    │
│ └─ ❌ Acesso admin                                                        │
│                                                                            │
│ ADMIN                                                                      │
│ ├─ Gerenciar todos os usuários                                           │
│ ├─ Ver logs de auditoria                                                 │
│ ├─ Gerenciar permissões                                                  │
│ ├─ Acessar admin django                                                  │
│ └─ ✓ Acesso total                                                        │
│                                                                            │
│ STAFF                                                                      │
│ ├─ Gerenciar clientes                                                    │
│ ├─ Ver alguns logs                                                       │
│ └─ ⚠️ Acesso limitado                                                     │
└──────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════

ARQUIVOS IMPORTANTES

📄 Backend
  • settings.py    → Configurações Django (DB, CORS, JWT, etc)
  • urls.py        → Rotas principais
  • api_urls.py    → Rotas da API (versionamento)
  • middleware.py  → JWT middleware + security

📄 Frontend
  • main.tsx       → Entry point React
  • App.tsx        → Componente raiz
  • vite.config.ts → Config Vite (build, server, etc)

📄 Documentação
  • SETUP.md       → Começa aqui!
  • API.md         → Endpoints da API
  • SECURITY.md    → Tópicos de segurança
  • DEPLOYMENT.md  → Deploy para produção

📄 Automação
  • setup.sh/.bat  → Setup inicial
  • dev.sh/.bat    → Rodar ambas apps


═══════════════════════════════════════════════════════════════════════════════

URLS IMPORTANTES

Local (Desenvolvimento):
  Frontend:  http://localhost:5173
  Backend:   http://localhost:8000
  Admin:     http://localhost:8000/admin
  API:       http://localhost:8000/api/v1

Produção:
  Frontend:  https://seu-dominio.com
  Backend:   https://seu-dominio.com/api/v1
  Admin:     https://seu-dominio.com/admin


═══════════════════════════════════════════════════════════════════════════════
```

**Estrutura criada com sucesso! 🎉**
