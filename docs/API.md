# API Documentation - AutoNexa

## 🔗 Base URL

```
http://localhost:8000/api/v1
```

## 🔐 Autenticação

Todas as requisições devem incluir o header:
```
Authorization: Bearer <access_token>
```

Exceções (públicas):
- `POST /auth/login/`
- `POST /auth/users/`
- `GET /public/*`

## 📚 Endpoints

### Auth

#### Login
```http
POST /auth/login/
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "senha123456"
}

Response:
{
  "refresh": "eyJ0eXAi...",
  "access": "eyJ0eXAi...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "role": "CLIENT"
  }
}
```

#### Register
```http
POST /auth/users/
Content-Type: application/json

{
  "email": "novo@example.com",
  "first_name": "João",
  "last_name": "Silva",
  "password": "senha123456",
  "password_confirm": "senha123456"
}

Response: 201 Created
```

#### Get Current User
```http
GET /auth/users/me/
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "email": "user@example.com",
  "role": "CLIENT",
  "created_at": "2026-05-28T10:00:00Z"
}
```

#### Refresh Token
```http
POST /auth/refresh/
Content-Type: application/json

{
  "refresh": "eyJ0eXAi..."
}

Response:
{
  "access": "eyJ0eXAi..."
}
```

#### Change Password
```http
POST /auth/users/change_password/
Authorization: Bearer <token>
Content-Type: application/json

{
  "old_password": "senha123456",
  "new_password": "novaSenha123456",
  "new_password_confirm": "novaSenha123456"
}

Response: 200 OK
```

#### Logout
```http
POST /auth/users/logout/
Authorization: Bearer <token>
Content-Type: application/json

{
  "refresh": "eyJ0eXAi..."
}

Response: 200 OK
```

### Usuários (Admin)

#### List Users
```http
GET /auth/users/
Authorization: Bearer <admin_token>

Response: 200 OK
{
  "count": 10,
  "next": "...",
  "results": [...]
}
```

#### Get User
```http
GET /auth/users/{id}/
Authorization: Bearer <token>

Response: 200 OK
```

### Client Profiles

#### List Profiles
```http
GET /admin/profiles/
Authorization: Bearer <token>

Response: 200 OK
```

#### Create/Update Profile
```http
POST /admin/profiles/
PATCH /admin/profiles/{id}/
Authorization: Bearer <token>
Content-Type: application/json

{
  "phone": "(11) 98765-4321",
  "address": "Rua Exemplo, 123",
  "city": "São Paulo",
  "state": "SP",
  "postal_code": "01234-567"
}

Response: 201 Created / 200 OK
```

### Audit Logs (Admin)

#### List Logs
```http
GET /admin/audit-logs/
Authorization: Bearer <admin_token>

Response: 200 OK
```

#### By User
```http
GET /admin/audit-logs/by_user/?user_id=1
Authorization: Bearer <admin_token>

Response: 200 OK
```

#### By Model
```http
GET /admin/audit-logs/by_model/?model_name=User
Authorization: Bearer <admin_token>

Response: 200 OK
```

## 📊 Status Codes

| Código | Significado |
|--------|------------|
| 200 | OK - Sucesso |
| 201 | Created - Criado com sucesso |
| 400 | Bad Request - Erro na requisição |
| 401 | Unauthorized - Token inválido/expirado |
| 403 | Forbidden - Sem permissão |
| 404 | Not Found - Recurso não encontrado |
| 500 | Server Error - Erro no servidor |

## 🔒 Permissões

| Endpoint | CLIENT | ADMIN | STAFF | Público |
|----------|--------|-------|-------|---------|
| POST /auth/login/ | ✅ | ✅ | ✅ | ✅ |
| POST /auth/users/ | ✅ | ✅ | ✅ | ✅ |
| GET /auth/users/me/ | ✅ | ✅ | ✅ | ❌ |
| GET /auth/users/ | ❌ | ✅ | ❌ | ❌ |
| GET /admin/* | ❌ | ✅ | ⚠️ | ❌ |
| GET /public/* | ✅ | ✅ | ✅ | ✅ |

## 💬 Erro Response

```json
{
  "email": ["Email já existe"],
  "password": ["Senha muito curta"]
}
```

## 🧪 Testar

Use o arquivo `API_TESTS.http` no VS Code com extensão REST Client.

Ou importe no Insomnia/Postman:
- Arquivo: `backend/API_TESTS.http`

## 📝 Rate Limiting

Atualmente sem rate limiting. Adicionar em produção:
```python
# settings.py
REST_FRAMEWORK = {
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
        'rest_framework.throttling.UserRateThrottle'
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '100/hour',
        'user': '1000/hour'
    }
}
```

## 📚 Versionamento API

Versão atual: **v1**

URLs futuras:
- `/api/v2/auth/login/`
- `/api/v2/users/`
