# Backend AutoNexa - Quick Start

## 🚀 Primeiros Passos (5 minutos)

### 1. Ambiente
```bash
# Criar e ativar ambiente virtual
python -m venv venv
venv\Scripts\activate
```

### 2. Dependências
```bash
pip install -r requirements.txt
```

### 3. Configuração
```bash
# Copiar arquivo de exemplo
copy .env.example .env

# Editar .env com suas configurações (banco de dados, etc)
```

### 4. Banco de dados
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Criar admin
```bash
python manage.py createsuperuser
# Email: admin@example.com
# Senha: admin123456
```

### 6. Rodar
```bash
python manage.py runserver
```

## 🔗 URLs Importantes

| Descrição | URL |
|-----------|-----|
| Admin Django | http://localhost:8000/admin/ |
| Login (API) | http://localhost:8000/api/v1/auth/login/ |
| Meu Perfil | http://localhost:8000/api/v1/auth/users/me/ |
| Logs (Admin) | http://localhost:8000/api/v1/admin/audit-logs/ |

## 📝 Testar API

Use o arquivo `API_TESTS.http` no VS Code com a extensão REST Client ou Insomnia/Postman.

## 🔐 Como Funciona a Segurança

### 1. **Autenticação JWT**
- Usuário faz login → recebe `access_token` e `refresh_token`
- `access_token` = válido por 24h, usado em cada requisição
- `refresh_token` = válido por 7 dias, para renovar `access_token`

### 2. **Roles (Papéis)**
```python
CLIENT  # Usuário comum
ADMIN   # Administrador completo
STAFF   # Staff intermediário
```

### 3. **Permissões por Rota**
```
/api/v1/auth/login/          # ❌ Sem autenticação (registro/login)
/api/v1/auth/users/me/       # ✅ Qualquer usuário autenticado
/api/v1/auth/users/          # ✅ Apenas ADMIN

/api/v1/public/*             # ❌ Sem autenticação (rotas públicas)

/api/v1/admin/*              # ✅ Apenas ADMIN
```

### 4. **Headers Necessários**
```
GET /api/v1/auth/users/me/ HTTP/1.1
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
```

## 🎯 Estrutura de Papéis

### CLIENT (Padrão)
- ✅ Ver próprio perfil
- ✅ Alterar própria senha
- ❌ Acessar admin
- ❌ Ver outros usuários

### ADMIN
- ✅ Acessar tudo
- ✅ Ver todos os usuários
- ✅ Ver logs de auditoria
- ✅ Gerenciar permissões

## 📚 Exemplo de Fluxo

### 1. Registro
```bash
POST /api/v1/auth/users/
{
  "email": "novo@example.com",
  "first_name": "João",
  "last_name": "Silva",
  "password": "senha123456",
  "password_confirm": "senha123456"
}
```

### 2. Login
```bash
POST /api/v1/auth/login/
{
  "email": "novo@example.com",
  "password": "senha123456"
}

# Response:
{
  "refresh": "eyJ0eXAi...",
  "access": "eyJ0eXAi...",
  "user": {
    "id": 1,
    "email": "novo@example.com",
    "role": "CLIENT"
  }
}
```

### 3. Usar Token
```bash
GET /api/v1/auth/users/me/
Authorization: Bearer eyJ0eXAi...
```

### 4. Renovar Token (quando expirar)
```bash
POST /api/v1/auth/refresh/
{
  "refresh": "eyJ0eXAi..."
}
```

## 🔧 Adicionar Nova Funcionalidade

### Criar Nova App
```bash
python manage.py startapp apps.produtos
```

### Adicionar ao settings.py
```python
INSTALLED_APPS = [
    ...
    'apps.produtos',
]
```

### Criar Modelo
```python
# apps/produtos/models.py
from apps.core.models import BaseModel

class Produto(BaseModel):
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    preco = models.DecimalField(max_digits=10, decimal_places=2)
```

### Criar Serializer
```python
# apps/produtos/serializers.py
from rest_framework import serializers
from .models import Produto

class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = '__all__'
```

### Criar ViewSet
```python
# apps/produtos/views.py
from rest_framework import viewsets
from .models import Produto
from .serializers import ProdutoSerializer
from apps.users.permissions import IsAdmin

class ProdutoViewSet(viewsets.ModelViewSet):
    queryset = Produto.objects.all()
    serializer_class = ProdutoSerializer
    permission_classes = [IsAdmin]  # Apenas admin pode gerenciar
```

### Registrar URLs
```python
# config/api_urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from apps.produtos.views import ProdutoViewSet

router = DefaultRouter()
router.register(r'produtos', ProdutoViewSet)

urlpatterns = [
    path('admin/', include(router.urls)),
]
```

## 🧪 Testes

```bash
# Rodar todos os testes
python manage.py test

# Rodar testes de um app
python manage.py test apps.users

# Com verbosidade
python manage.py test --verbosity=2
```

## 📊 Admin Django

Acesse: http://localhost:8000/admin/

**Login padrão:**
- Email: admin@example.com
- Senha: admin123456

## ⚠️ Checklist de Produção

- [ ] Alterar `SECRET_KEY` em `.env`
- [ ] Defini `DEBUG=False` em `.env`
- [ ] Configurar `ALLOWED_HOSTS` com seu domínio
- [ ] Configurar `CORS_ALLOWED_ORIGINS` com domínios permitidos
- [ ] Usar PostgreSQL (não SQLite)
- [ ] Configurar email para notificações
- [ ] Adicionar certificado SSL/HTTPS
- [ ] Configurar backups do banco
- [ ] Adicionar rate limiting
- [ ] Monitorar com ferramentas (Sentry, NewRelic, etc)

## 🆘 Problemas Comuns

### Erro: "No module named 'django'"
```bash
pip install -r requirements.txt
```

### Erro: "psycopg2: command not found"
```bash
pip install psycopg2-binary
```

### Erro: "database connection refused"
Verifique se PostgreSQL está rodando e credenciais estão corretas em `.env`

### Token Expirado
Envie o `refresh_token` para `POST /api/v1/auth/refresh/`

## 📞 Suporte

Veja a documentação completa em `README.md` e `FRONTEND_INTEGRATION.md`
