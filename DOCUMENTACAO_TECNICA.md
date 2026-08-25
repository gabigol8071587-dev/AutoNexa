# 🏗️ DOCUMENTAÇÃO TÉCNICA - ARQUITETURA AUTONEXA

**Data:** 25 de Junho de 2026

---

## 📐 ARQUITETURA GERAL

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NAVEGADOR DO USUÁRIO                              │
│                        (http://localhost:5173)                              │
└─────────────────────────────────────────────────────────────────────────────┘
              │
              ├──────────────────────────────────────────────────┐
              │                                                  │
              ▼                                                  ▼
    ┌──────────────────────────┐              ┌──────────────────────────┐
    │   FRONTEND (React)       │              │   STATIC FILES           │
    │  ├─ Components           │              │  ├─ CSS                 │
    │  ├─ Pages                │              │  ├─ Fonts               │
    │  ├─ Services (Axios)     │              │  └─ Images              │
    │  ├─ Context              │              └──────────────────────────┘
    │  ├─ Hooks                │
    │  └─ TypeScript           │
    │  http://localhost:5173   │
    └──────────────────────────┘
              │
              │ Requisições HTTP + JWT
              │ Authorization: Bearer <token>
              │
              ▼
    ┌─────────────────────────────────────────────────────────┐
    │            NGINX (Proxy Reverso)                        │
    │            http://localhost:80                          │
    │  ├─ /api/* → Backend :8000                             │
    │  ├─ /admin/* → Backend :8000                           │
    │  ├─ /static/* → Static files                           │
    │  ├─ /media/* → Media files                             │
    │  └─ /* → Frontend SPA                                  │
    └─────────────────────────────────────────────────────────┘
              │
              ├─ /api/v1/* ────────────┬────────────────────────┐
              │                        │                        │
              ▼                        ▼                        ▼
    ┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
    │  BACKEND API     │    │ STATIC FILES     │    │  MEDIA FILES     │
    │ (Django)         │    │ /static/         │    │  /media/         │
    │ :8000            │    │ CSS, JS, Fonts   │    │  Uploads         │
    │                  │    │                  │    │                  │
    │ Apps:            │    └──────────────────┘    └──────────────────┘
    │ ├─ users         │
    │ ├─ core          │
    │ ├─ produtos      │
    │ └─ (extensível)  │
    └──────────────────┘
              │
              ▼
    ┌─────────────────────────────────────────────────────────┐
    │         DATABASE LAYER                                  │
    │  SQLite (dev) ────────┬────────── PostgreSQL (prod)     │
    │  db.sqlite3           │                   :5432         │
    │                       │            PostgreSQL 14        │
    │                       ▼                                 │
    │         Tables: users, products, orders, etc            │
    └─────────────────────────────────────────────────────────┘
```

---

## 🔄 FLUXO DE AUTENTICAÇÃO

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     FLUXO DE LOGIN - JWT                                │
└─────────────────────────────────────────────────────────────────────────┘

1. FRONTEND - Login
   ├─ Usuário entra email + senha
   └─ Clica "Entrar"
          │
          ▼
   POST /api/v1/auth/login/
   {
     "email": "user@example.com",
     "password": "senha123456"
   }

2. BACKEND - Validação
   ├─ Verifica email + senha
   ├─ Gera access_token (JWT, 24h)
   ├─ Gera refresh_token (7 dias)
   └─ Retorna ao frontend
          │
          ▼
   200 OK Response:
   {
     "access": "eyJ0eXAi...",      ← Usar em cada requisição
     "refresh": "eyJ0eXAi...",     ← Usar para renovar
     "user": {
       "id": 1,
       "email": "user@example.com",
       "role": "CLIENT"
     }
   }

3. FRONTEND - Armazenar
   ├─ Salva access_token em localStorage
   ├─ Salva refresh_token em localStorage
   └─ Redireciona para home
          │
          ▼
   localStorage = {
     "access_token": "eyJ0eXAi...",
     "refresh_token": "eyJ0eXAi...",
   }

4. FRONTEND - Usar Token
   ├─ Em cada requisição
   ├─ Adiciona header: Authorization: Bearer <access_token>
   └─ Exemplo:
          │
          ▼
   GET /api/v1/auth/users/me/
   Headers: {
     "Authorization": "Bearer eyJ0eXAi..."
   }

5. BACKEND - Validar Token
   ├─ Middleware JWT valida token
   ├─ Extrai user_id do token
   ├─ Valida expiração (24h)
   └─ Processa requisição
          │
          ▼
   200 OK Response:
   {
     "id": 1,
     "email": "user@example.com",
     "role": "CLIENT"
   }

6. SE TOKEN EXPIROU
   ├─ Backend retorna 401 Unauthorized
   │
   ▼
   FRONTEND - Renovar Token
   POST /api/v1/auth/refresh/
   {
     "refresh": "eyJ0eXAi..."
   }
          │
          ▼
   BACKEND - Gera novo access_token
   200 OK Response:
   {
     "access": "eyJ0eXAi..."  ← Novo token
   }
          │
          ▼
   FRONTEND - Atualiza localStorage
   └─ Tenta requisição original novamente

7. LOGOUT
   POST /api/v1/auth/users/logout/
   {
     "refresh": "eyJ0eXAi..."
   }
          │
          ▼
   BACKEND
   ├─ Revoga refresh_token (marca como is_revoked=True)
   ├─ Registra logout no AuditLog
   └─ Retorna 200 OK
          │
          ▼
   FRONTEND
   ├─ Limpa localStorage
   └─ Redireciona para login
```

---

## 🗄️ MODELO DE DADOS

### Tabelas Principais

```
┌──────────────────────────────┐
│        users_user            │
├──────────────────────────────┤
│ id (PK)                      │
│ email (UNIQUE)               │ ← Usado como username
│ first_name                   │
│ last_name                    │
│ password (hash)              │
│ role (CLIENT/ADMIN/STAFF)    │ ← Nível de acesso
│ is_active                    │
│ is_staff                     │
│ is_superuser                 │
│ created_at                   │
│ updated_at                   │
└──────────────────────────────┘
         ▲
         │ 1:1
         │
┌────────────────────────────────┐        ┌────────────────────────────┐
│   core_clientprofile           │        │   users_refreshtoken       │
├────────────────────────────────┤        ├────────────────────────────┤
│ id (PK)                        │        │ id (PK)                    │
│ user_id (FK, OneToOne)         │        │ user_id (FK)               │
│ phone                          │        │ token (TextField)          │
│ address                        │        │ created_at                 │
│ city                           │        │ expires_at                 │
│ state                          │        │ is_revoked (Boolean)       │
│ postal_code                    │        └────────────────────────────┘
│ created_at                     │
│ updated_at                     │
└────────────────────────────────┘

┌────────────────────────────────┐
│   core_auditlog                │
├────────────────────────────────┤
│ id (PK)                        │
│ user_id (FK, nullable)         │
│ action (CREATE/UPDATE/DELETE)  │ ← Tipo de ação
│ model_name                     │ ← Qual modelo foi afetado
│ object_id                      │ ← ID do objeto
│ description                    │
│ ip_address                     │ ← Rastreamento IP
│ created_at                     │
└────────────────────────────────┘

┌────────────────────────────────┐
│   produtos_product             │
├────────────────────────────────┤
│ id (PK)                        │
│ nome                           │
│ descricao                      │
│ preco (DecimalField)           │
│ criado_por (FK → User)         │
│ created_at                     │
│ updated_at                     │
└────────────────────────────────┘
         │ 1:M
         │
┌────────────────────────────────┐
│   produtos_order               │
├────────────────────────────────┤
│ id (PK)                        │
│ user_id (FK → User)            │
│ total (DecimalField)           │
│ status                         │
│ created_at                     │
│ updated_at                     │
└────────────────────────────────┘
         │ 1:M
         │
┌────────────────────────────────┐
│   produtos_orderitem           │
├────────────────────────────────┤
│ id (PK)                        │
│ order_id (FK)                  │
│ product_id (FK)                │
│ quantity                       │
│ price                          │
└────────────────────────────────┘
```

---

## 🔌 ENDPOINTS DA API

### Autenticação (Público)
```
POST   /api/v1/auth/login/
POST   /api/v1/auth/refresh/
POST   /api/v1/auth/users/              (registrar novo usuário)
POST   /api/v1/auth/users/logout/
POST   /api/v1/auth/users/change_password/
```

### Usuário (Autenticado)
```
GET    /api/v1/auth/users/me/           (meu perfil)
PATCH  /api/v1/auth/users/me/           (editar perfil)
```

### Admin (Admin)
```
GET    /api/v1/auth/users/              (listar)
GET    /api/v1/auth/users/{id}/         (detalhes)
PATCH  /api/v1/auth/users/{id}/         (editar)
DELETE /api/v1/auth/users/{id}/         (deletar)

GET    /api/v1/admin/profiles/          (listar perfis)
POST   /api/v1/admin/profiles/          (criar)
PATCH  /api/v1/admin/profiles/{id}/     (editar)

GET    /api/v1/admin/audit-logs/        (logs)
GET    /api/v1/admin/audit-logs/by_user/?user_id=1
GET    /api/v1/admin/audit-logs/by_model/?model_name=User
```

### Público
```
GET    /api/v1/public/products/         (listar produtos)
GET    /api/v1/public/products/{id}/    (detalhes)
```

### Admin (Produtos)
```
POST   /api/v1/admin/products/          (criar)
PATCH  /api/v1/admin/products/{id}/     (editar)
DELETE /api/v1/admin/products/{id}/     (deletar)
```

---

## 🛡️ FLUXO DE SEGURANÇA

```
┌─────────────────────────────────────────────────────────────────┐
│              REQUEST LIFECYCLE - SEGURANÇA                      │
└─────────────────────────────────────────────────────────────────┘

1. REQUEST CHEGA NO NGINX
   ├─ Valida HTTPS (em produção)
   ├─ Aplica rate limit
   └─ Roteia para backend/frontend/static
          │
          ▼
2. DJANGO MIDDLEWARE (config/middleware.py)
   ├─ CorsMiddleware: Valida Origin
   ├─ SecurityMiddleware: Headers de segurança
   ├─ JWTAuthenticationMiddleware: Valida JWT se necessário
   └─ SessionMiddleware: CSRF tokens
          │
          ▼
3. AUTENTICAÇÃO (se endpoint protegido)
   ├─ Extrai token do header Authorization
   ├─ Valida assinatura JWT
   ├─ Verifica expiração
   ├─ Busca usuário no banco
   └─ Se inválido: 401 Unauthorized
          │
          ▼
4. AUTORIZAÇÃO (se necessário)
   ├─ Verifica role do usuário (CLIENT/ADMIN/STAFF)
   ├─ Verifica permissões específicas
   └─ Se sem permissão: 403 Forbidden
          │
          ▼
5. VALIDAÇÃO DE INPUTS
   ├─ Django ORM previne SQL injection
   ├─ Serializers validam dados
   ├─ Type hints (TypeScript frontend)
   └─ Se inválido: 400 Bad Request
          │
          ▼
6. PROCESSAMENTO
   ├─ Executa lógica da view
   ├─ Registra ação em AuditLog (se aplicável)
   ├─ Salva em banco de dados
   └─ Retorna resposta JSON
          │
          ▼
7. RESPONSE
   ├─ Adiciona security headers
   ├─ Define status code apropriado
   └─ Envia ao cliente

HEADERS DE SEGURANÇA ADICIONADOS:
├─ X-Content-Type-Options: nosniff        (previne MIME sniffing)
├─ X-Frame-Options: DENY                  (previne clickjacking)
├─ X-XSS-Protection: 1; mode=block        (XSS protection)
├─ Strict-Transport-Security: HSTS        (força HTTPS)
└─ Content-Security-Policy: ...           (CSP headers)
```

---

## 📊 ROLES E PERMISSÕES

```
┌───────────────────────────────────────────────────────────────┐
│                  SISTEMA DE ROLES                             │
└───────────────────────────────────────────────────────────────┘

CLIENT (Usuário Comum)
├─ Login/Logout
├─ Editar próprio perfil
├─ Ver produtos
├─ Fazer pedidos
├─ Ver histórico de pedidos
└─ Não pode: editar outros usuários, acessar admin

STAFF (Administrador Intermediário)
├─ Tudo do CLIENT
├─ Ver todos os usuários
├─ Ver pedidos de outros
├─ Gerenciar produtos
├─ Ver audit logs
└─ Não pode: deletar usuários, mudar roles

ADMIN (Administrador Total)
├─ Tudo do STAFF
├─ Criar/editar/deletar usuários
├─ Alterar roles de usuários
├─ Gerenciar tudo
└─ Acesso completo ao sistema

PERMISSION CHECK FLOW:
┌──────────────────────┐
│  Usuário faz request │
└──────────────┬───────┘
               │
               ▼
┌──────────────────────────────────┐
│ Verifica if is_authenticated?    │
└──────────────┬──────────────────┬┘
              YES                NO
               │                 │
               ▼                 ▼
     ┌─────────────────┐    ┌──────────────────┐
     │ Verifica role   │    │ Se público OK    │
     └────┬────────────┘    │ Senão: 401       │
          │                 └──────────────────┘
          ├─ CLIENT?
          ├─ STAFF?
          └─ ADMIN?
               │
               ▼
     ┌─────────────────┐
     │ Verifica permis │
     │ específicas     │
     └────┬────────────┘
          │
    ┌─────┴──────┐
    │             │
   YES           NO
    │             │
    ▼             ▼
  ALLOW      403 FORBIDDEN
```

---

## 🔄 CICLO DE DESENVOLVIMENTO

```
┌─────────────────────────────────────────────────────────────────┐
│                 DESENVOLVIMENTO LOCAL                           │
└─────────────────────────────────────────────────────────────────┘

1. FRONTEND (React)
   ├─ Editar componente em src/
   ├─ Vite detecta mudança
   ├─ HMR (Hot Module Replacement) atualiza navegador
   └─ Sem recarregar página inteira (< 100ms)

2. BACKEND (Django)
   ├─ Editar view/model/serializer
   ├─ Django development server detecta mudança
   ├─ Recarrega aplicação automaticamente
   └─ Sem perder estado (< 1s)

3. BANCO DE DADOS
   ├─ Editar modelo
   ├─ Criar migration: python manage.py makemigrations
   ├─ Aplicar: python manage.py migrate
   └─ Banco atualizado

4. TESTES
   ├─ Backend: python manage.py test
   ├─ Frontend: npm run test
   └─ Ambos rodam em paralelo

ARQUIVOS MONITORADOS:
Frontend:
├─ src/**/*.{ts,tsx,css}
├─ public/**/*
└─ vite.config.ts

Backend:
├─ apps/**/*.py
├─ config/*.py
└─ requirements.txt
```

---

## 📦 ESTRUTURA DE PASTAS

```
AUTONEXA/
│
├── 📁 frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx              ← Entry point + Router
│   │   │   ├── components/
│   │   │   │   ├── NavBar.tsx       ← Navegação
│   │   │   │   ├── ProductCard.tsx  ← Card produto
│   │   │   │   ├── StoryWidget.tsx  ← Stories carousel
│   │   │   │   └── ui/              ← 30+ componentes base
│   │   │   ├── pages/               ← 9 páginas principais
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── ProductsPage.tsx
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   └── ...
│   │   │   ├── services/
│   │   │   │   └── api.ts           ← Axios + interceptors
│   │   │   ├── context/
│   │   │   │   ├── AuthContext.tsx  ← Auth state
│   │   │   │   └── CartContext.tsx  ← Cart state
│   │   │   ├── types/
│   │   │   │   └── product.ts       ← TypeScript types
│   │   │   └── styles/
│   │   │       ├── index.css
│   │   │       ├── tailwind.css
│   │   │       └── theme.css
│   │   ├── main.tsx                ← Render root
│   │   └── vite-env.d.ts           ← Vite types
│   ├── public/
│   │   └── ... (assets estáticos)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── 📁 backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── settings.py        ← Configurações Django
│   │   │   ├── urls.py            ← URLs principais
│   │   │   ├── api_urls.py        ← API routes
│   │   │   ├── middleware.py      ← JWT + CORS
│   │   │   ├── wsgi.py            ← WSGI production
│   │   │   └── __init__.py
│   │   │
│   │   └── apps/
│   │       ├── users/
│   │       │   ├── models.py      ← User, RefreshToken
│   │       │   ├── views.py       ← ViewSets
│   │       │   ├── serializers.py ← Serializers
│   │       │   ├── permissions.py ← Permissões customizadas
│   │       │   ├── urls.py
│   │       │   ├── admin.py
│   │       │   ├── apps.py
│   │       │   └── migrations/
│   │       │
│   │       ├── core/
│   │       │   ├── models.py      ← ClientProfile, AuditLog
│   │       │   ├── views.py
│   │       │   ├── serializers.py
│   │       │   ├── urls_public.py
│   │       │   ├── urls_admin.py
│   │       │   ├── admin.py
│   │       │   ├── apps.py
│   │       │   └── migrations/
│   │       │
│   │       └── produtos/
│   │           ├── models.py      ← Product, Order, OrderItem
│   │           ├── views.py
│   │           ├── serializers.py
│   │           ├── urls.py
│   │           ├── admin.py
│   │           ├── apps.py
│   │           └── migrations/
│   │
│   ├── tests/
│   │   ├── test_auth.py
│   │   ├── test_users.py
│   │   └── test_core.py
│   │
│   ├── static/
│   ├── media/
│   ├── manage.py
│   ├── requirements.txt
│   ├── db.sqlite3 (dev)
│   ├── .env.example
│   ├── Dockerfile
│   ├── entrypoint.sh
│   └── README.md
│
├── 📁 docs/
│   ├── SETUP.md                 ← Setup inicial
│   ├── FRONTEND.md              ← Guia React
│   ├── BACKEND.md               ← Guia Django
│   ├── API.md                   ← Endpoints
│   ├── SECURITY.md              ← Segurança
│   ├── DEPLOYMENT.md            ← Deploy
│   └── SCRIPTS.md               ← Scripts
│
├── 📁 config/
│   ├── .env.example
│   ├── docker-compose.yml
│   └── nginx.conf
│
├── 📁 scripts/
│   ├── setup.sh
│   ├── setup.bat
│   ├── dev.sh
│   ├── dev.bat
│   ├── deploy.sh
│   └── auth_proxy.py
│
├── .gitignore
├── package.json (root - optional)
├── docker-compose.yml
├── Dockerfile.frontend
├── nginx.conf
├── README.md
├── README_NOVO.md
├── COMECE_AQUI.md
├── CONFIG.md
├── ESTRUTURA.md
├── ATTRIBUTIONS.md
├── RELATORIO_PROJETO_COMPLETO.md    ← Este documento
└── RESUMO_EXECUTIVO.md
```

---

## 🔍 ADICIONAR NOVA FUNCIONALIDADE

### Exemplo: Criar Endpoint de Cupons

#### Backend

**1. Criar Model**
```python
# backend/apps/produtos/models.py
class Cupom(BaseModel):
    codigo = models.CharField(max_length=50, unique=True)
    desconto = models.DecimalField(max_digits=5, decimal_places=2)  # %
    ativo = models.BooleanField(default=True)
    max_usos = models.IntegerField(null=True, blank=True)
    usos = models.IntegerField(default=0)
```

**2. Criar Serializer**
```python
# backend/apps/produtos/serializers.py
class CupomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cupom
        fields = '__all__'
```

**3. Criar ViewSet**
```python
# backend/apps/produtos/views.py
class CupomViewSet(viewsets.ModelViewSet):
    queryset = Cupom.objects.all()
    serializer_class = CupomSerializer
    permission_classes = [IsAuthenticated]  # ou custom
```

**4. Registrar Rota**
```python
# backend/config/api_urls.py
router = DefaultRouter()
router.register(r'cupons', CupomViewSet)
```

**5. Migrations**
```bash
python manage.py makemigrations
python manage.py migrate
```

#### Frontend

**1. Criar Tipo**
```typescript
// frontend/src/types/product.ts
export interface Cupom {
  id: number;
  codigo: string;
  desconto: number;
  ativo: boolean;
}
```

**2. Criar Serviço**
```typescript
// frontend/src/services/api.ts
export const getCupom = (codigo: string) => 
  api.get(`/admin/cupons/?codigo=${codigo}`);
```

**3. Usar em Componente**
```typescript
// frontend/src/pages/CheckoutPage.tsx
const [cupom, setCupom] = useState('');

const aplicarCupom = async () => {
  const res = await getCupom(cupom);
  // Aplicar desconto
};
```

---

## 🚀 DEPLOY EM PRODUÇÃO

```
┌─────────────────────────────────────────────────────────────────┐
│                   DEPLOY STRATEGY                               │
└─────────────────────────────────────────────────────────────────┘

1. BUILD
   Frontend:
   ├─ npm run build           → Cria dist/
   ├─ Minificado + tree shake
   └─ ~500KB gzip

   Backend:
   ├─ Instala dependências: pip install -r requirements.txt
   ├─ Migrations: python manage.py migrate
   ├─ Collect static: python manage.py collectstatic
   └─ Pronto para Gunicorn

2. DOCKER
   ├─ Build imagem backend: docker build -t autonexa-backend .
   ├─ Build imagem frontend: docker build -f Dockerfile.frontend .
   └─ Push para registry (Docker Hub, ECR, etc)

3. ORCHESTRATION
   ├─ Docker Compose (dev/staging)
   ├─ Kubernetes (production - opcional)
   └─ Health checks configurados

4. DATABASE
   ├─ PostgreSQL em RDS/Cloud
   ├─ Backup automático
   ├─ SSL/TLS para conexão
   └─ Migrations executadas

5. NGINX
   ├─ Proxy reverso
   ├─ SSL/TLS terminação
   ├─ Cache estático
   ├─ Gzip compression
   └─ Rate limiting

6. MONITORING
   ├─ Sentry (error tracking)
   ├─ DataDog (APM)
   ├─ CloudWatch (logs)
   └─ Prometheus (metrics)

COMANDOS:
├─ docker-compose -f config/docker-compose.yml up -d
├─ docker logs container_name
├─ docker exec container_name python manage.py migrate
└─ bash scripts/deploy.sh
```

---

## 📈 PERFORMANCE

### Frontend
- Vite: Build ~500ms
- HMR: <100ms
- Lazy loading de componentes
- Code splitting automático
- Tree shaking de CSS/JS
- Otimização de imagens

### Backend
- Django ORM com select_related/prefetch_related
- Indexação no banco
- Cache de queries
- Paginação (20 items)
- Connection pooling
- Middleware otimizado

### Infraestrutura
- Nginx: reverse proxy + cache
- Gzip compression
- HTTP/2
- CDN para assets (opcional)
- Database connection pooling

---

**Documentação Técnica Completa - AutoNexa**
