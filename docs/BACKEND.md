# Backend Guide - AutoNexa

## 📁 Estrutura

```
backend/
├── src/                        # Código fonte
│   ├── config/
│   │   ├── settings.py        # Configurações Django
│   │   ├── urls.py            # URLs principais
│   │   ├── api_urls.py        # URLs da API
│   │   ├── middleware.py      # Middlewares
│   │   ├── wsgi.py
│   │   └── __init__.py
│   │
│   └── apps/
│       ├── users/             # Autenticação
│       │   ├── models.py      # User, RefreshToken
│       │   ├── views.py       # ViewSets
│       │   ├── serializers.py
│       │   ├── permissions.py
│       │   ├── urls.py
│       │   ├── admin.py
│       │   └── apps.py
│       │
│       └── core/              # App principal
│           ├── models.py      # ClientProfile, AuditLog
│           ├── views.py
│           ├── serializers.py
│           ├── urls_public.py
│           ├── urls_admin.py
│           ├── admin.py
│           └── apps.py
│
├── tests/                      # Testes
│   ├── test_auth.py
│   ├── test_users.py
│   └── test_core.py
│
├── manage.py
├── requirements.txt
├── .env.example
└── wsgi.py (produção)
```

## 🚀 Setup

```bash
cd backend

# 1. Ambiente virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 2. Instalar
pip install -r requirements.txt

# 3. Configurar .env
cp .env.example .env
# Editar .env com suas configurações

# 4. Migrations
python manage.py makemigrations
python manage.py migrate

# 5. Criar superuser
python manage.py createsuperuser

# 6. Rodar
python manage.py runserver
```

## 🔐 Sistema de Autenticação

### Roles
- **CLIENT** - Usuário comum
- **ADMIN** - Administrador
- **STAFF** - Staff intermediário

### Fluxo de Login

```
1. POST /api/v1/auth/login/
   ├── Email + Senha
   └── Recebe: access_token, refresh_token, user

2. Usar access_token em cada requisição
   ├── Header: Authorization: Bearer <token>
   └── Válido por 24h

3. Se expirar, renovar com refresh_token
   ├── POST /api/v1/auth/refresh/
   └── Recebe novo access_token
```

## 🛣️ Rotas Principais

### Autenticação
```
POST   /api/v1/auth/login/              # Login
POST   /api/v1/auth/refresh/            # Renovar token
POST   /api/v1/auth/users/              # Registrar
GET    /api/v1/auth/users/me/           # Meu perfil
POST   /api/v1/auth/users/logout/       # Logout
POST   /api/v1/auth/users/change_password/  # Alterar senha
```

### Usuários (Admin)
```
GET    /api/v1/auth/users/              # Listar
GET    /api/v1/auth/users/{id}/         # Detalhes
```

### Admin
```
GET    /api/v1/admin/profiles/          # Perfis
GET    /api/v1/admin/audit-logs/        # Logs
```

### Público
```
GET    /api/v1/public/                  # Rotas públicas
```

## 📝 Adicionar Nova Funcionalidade

### 1. Criar App
```bash
python manage.py startapp apps.produtos
```

### 2. Editar settings.py
```python
INSTALLED_APPS = [
    ...
    'apps.produtos',
]
```

### 3. Criar Modelo
```python
# apps/produtos/models.py
from apps.core.models import BaseModel

class Produto(BaseModel):
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    preco = models.DecimalField(max_digits=10, decimal_places=2)
    criado_por = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
```

### 4. Criar Serializer
```python
# apps/produtos/serializers.py
from rest_framework import serializers
from .models import Produto

class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = '__all__'
```

### 5. Criar ViewSet
```python
# apps/produtos/views.py
from rest_framework import viewsets
from .models import Produto
from .serializers import ProdutoSerializer

class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer
```

### 6. Registrar Rotas
```python
# config/api_urls.py
from rest_framework.routers import DefaultRouter
from apps.produtos.views import ProdutoViewSet

router = DefaultRouter()
router.register(r'produtos', ProdutoViewSet)

urlpatterns = [
    path('admin/', include(router.urls)),
]
```

### 7. Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

## 🧪 Testes

```bash
# Rodar todos
python manage.py test

# Um app específico
python manage.py test apps.users

# Um arquivo
python manage.py test apps.users.tests.test_auth

# Com verbosidade
python manage.py test --verbosity=2
```

## 📊 Admin Django

Acesse: http://localhost:8000/admin/

Registrar modelos:
```python
# apps/produtos/admin.py
from django.contrib import admin
from .models import Produto

@admin.register(Produto)
class ProdutoAdmin(admin.ModelAdmin):
    list_display = ['nome', 'preco', 'criado_por']
    list_filter = ['criado_por']
    search_fields = ['nome']
```

## 🔧 Comandos Úteis

```bash
# Criar migrations
python manage.py makemigrations

# Aplicar migrations
python manage.py migrate

# Criar superuser
python manage.py createsuperuser

# Shell Django (testar coisas)
python manage.py shell

# Limpar migrations
python manage.py migrate apps.users zero

# Collectstatic (produção)
python manage.py collectstatic
```

## 📦 Dependências

Ver `requirements.txt` para versões:
- Django
- djangorestframework
- djangorestframework-simplejwt
- django-cors-headers
- psycopg2-binary
- python-dotenv

## ✅ Checklist

- [ ] Setup inicial
- [ ] Criar superuser
- [ ] Teste de login
- [ ] Adicionar apps específicas
- [ ] Criar testes
- [ ] Configurar logging
- [ ] Setup produção
