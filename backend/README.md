# Backend - AutoNexa

Backend Django com autenticação JWT, sistema de roles e separação entre rotas públicas (clientes) e administrativas.

## 🚀 Configuração Inicial

### 1. Criar ambiente virtual
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
```

### 2. Instalar dependências
```bash
pip install -r requirements.txt
```

### 3. Configurar variáveis de ambiente
```bash
cp .env.example .env
# Edite .env com suas configurações
```

### 4. Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Criar superuser (admin)
```bash
python manage.py createsuperuser
```

### 6. Rodar servidor
```bash
python manage.py runserver
```

## 📋 Estrutura

```
backend/
├── config/              # Configurações do Django
│   ├── settings.py     # Configurações principais
│   ├── urls.py         # URLs principais
│   ├── api_urls.py     # URLs da API
│   └── middleware.py   # Middlewares customizados
├── apps/
│   ├── users/          # App de usuários e autenticação
│   │   ├── models.py      # Modelos: User, RefreshToken
│   │   ├── views.py       # ViewSets de autenticação
│   │   ├── permissions.py # Permissões customizadas
│   │   └── serializers.py # Serializadores
│   └── core/           # App principal
│       ├── models.py      # Modelos: ClientProfile, AuditLog
│       ├── views.py       # ViewSets
│       ├── urls_public.py # Rotas públicas
│       └── urls_admin.py  # Rotas administrativas
└── manage.py
```

## 🔐 Sistema de Segurança

### Roles (Papéis)
- **CLIENT**: Usuário comum, cliente
- **ADMIN**: Administrador com acesso completo
- **STAFF**: Staff com permissões intermediárias

### Permissões
- `IsAdmin`: Apenas admin
- `IsClient`: Apenas cliente
- `IsStaff`: Staff ou admin
- `IsAdminOrReadOnly`: Admin pode fazer tudo, outros apenas leem
- `IsOwnerOrAdmin`: Apenas o dono ou admin

## 🔑 Autenticação

### Login
```bash
POST /api/v1/auth/login/
{
    "email": "user@example.com",
    "password": "senha123"
}

# Response
{
    "refresh": "token...",
    "access": "token...",
    "user": {
        "id": 1,
        "email": "user@example.com",
        "role": "CLIENT"
    }
}
```

### Refresh Token
```bash
POST /api/v1/auth/refresh/
{
    "refresh": "token..."
}
```

### Logout
```bash
POST /api/v1/auth/users/logout/
{
    "refresh": "token..."
}
```

## 📍 Endpoints

### Autenticação
- `POST /api/v1/auth/login/` - Login
- `POST /api/v1/auth/refresh/` - Renovar token
- `POST /api/v1/auth/users/` - Registrar novo usuário
- `POST /api/v1/auth/users/logout/` - Logout

### Usuários
- `GET /api/v1/auth/users/` - Listar (apenas admin)
- `GET /api/v1/auth/users/me/` - Meu perfil
- `GET /api/v1/auth/users/{id}/` - Detalhes do usuário
- `POST /api/v1/auth/users/change_password/` - Alterar senha

### Admin
- `GET/POST /api/v1/admin/profiles/` - Gerenciar perfis
- `GET /api/v1/admin/audit-logs/` - Logs de auditoria

### Público
- `GET /api/v1/public/` - Rotas públicas (a definir)

## 🛠️ Desenvolvimento

### Adicionar nova app
```bash
python manage.py startapp apps.minhaapp
```

### Adicionar modelo
```python
# apps/minhaapp/models.py
from apps.core.models import BaseModel

class MeuModelo(BaseModel):
    nome = models.CharField(max_length=100)
    # ...
```

### Adicionar viewset
```python
# apps/minhaapp/views.py
from rest_framework import viewsets
from .models import MeuModelo
from .serializers import MeuModeloSerializer

class MeuModeloViewSet(viewsets.ModelViewSet):
    queryset = MeuModelo.objects.all()
    serializer_class = MeuModeloSerializer
```

### Registrar no router
```python
# config/api_urls.py
path('minhaapp/', include('apps.minhaapp.urls')),
```

## 🗄️ Banco de Dados

### PostgreSQL (recomendado)
```bash
# Instalar psycopg2
pip install psycopg2-binary
```

```python
# .env
DB_ENGINE=django.db.backends.postgresql
DB_NAME=autonexa_db
DB_USER=postgres
DB_PASSWORD=sua-senha
DB_HOST=localhost
DB_PORT=5432
```

### SQLite (padrão)
Sem configuração adicional, usa `db.sqlite3`

## 📝 Logging

Todos os eventos importantes são registrados em `AuditLog`. Você pode ver no admin em `Logs de Auditoria`.

## 🚨 Segurança em Produção

1. **SECRET_KEY**: Altere em `.env`
2. **DEBUG**: Defina como `False` em produção
3. **ALLOWED_HOSTS**: Configure hosts permitidos
4. **CORS**: Configure `CORS_ALLOWED_ORIGINS` apenas com domínios confiáveis
5. **HTTPS**: Use SSL/TLS em produção
6. **Database**: Use senha forte
7. **JWT**: Use chave secreta forte para `JWT_SECRET_KEY`

## 📚 Recursos

- [Django Docs](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [djangorestframework-simplejwt](https://django-rest-framework-simplejwt.readthedocs.io/)

## ✅ Próximos Passos

- [ ] Adicionar testes
- [ ] Configurar email/notificações
- [ ] Adicionar rate limiting
- [ ] Adicionar validações customizadas
- [ ] Configurar CI/CD
- [ ] Documentação com Swagger/OpenAPI
