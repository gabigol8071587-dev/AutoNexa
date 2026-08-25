# Segurança - AutoNexa

## 🔐 Implementado

### Autenticação JWT
- Access tokens (24h)
- Refresh tokens (7 dias)
- Token refresh automático
- Logout com revogação

### Autorização (RBAC)
- **CLIENT** - Acesso limitado
- **ADMIN** - Acesso total
- **STAFF** - Acesso intermediário

### Proteções
- CORS configurado
- CSRF token
- SQL Injection Prevention (ORM Django)
- XSS Prevention
- Rate limiting (implementar)

### Logging
- Audit logs de todas ações
- IP tracking
- Timestamps

## 📋 Checklist Produção

### Django Settings
- [ ] `DEBUG = False`
- [ ] `SECRET_KEY` = chave segura
- [ ] `ALLOWED_HOSTS` = domínios permitidos
- [ ] `CORS_ALLOWED_ORIGINS` = domínios permitidos

### Database
- [ ] PostgreSQL em produção
- [ ] Backup automático
- [ ] SSL/TLS para conexão

### API
- [ ] HTTPS obrigatório
- [ ] Rate limiting ativado
- [ ] API versioning
- [ ] API documentation

### Frontend
- [ ] HTTPS
- [ ] CSP headers
- [ ] No console logs
- [ ] Build minificado

### Deployment
- [ ] Environment variables
- [ ] Docker container
- [ ] Health checks
- [ ] Monitoring

## 🚀 Implementar Rate Limiting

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

## 🔒 Implementar 2FA (Two Factor Authentication)

```bash
pip install django-otp qrcode
```

```python
# apps/users/models.py
from django_otp.plugins.otp_totp.models import TOTP

# Adicionar suporte para TOTP
```

## 🛡️ Headers de Segurança

```python
# config/middleware.py
class SecurityHeadersMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        response = self.get_response(request)
        response['X-Content-Type-Options'] = 'nosniff'
        response['X-Frame-Options'] = 'DENY'
        response['X-XSS-Protection'] = '1; mode=block'
        response['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'
        return response
```

## 🚨 Gestão de Secrets

### Variáveis Sensíveis

```
.env (não commitar)
├── SECRET_KEY
├── DB_PASSWORD
├── JWT_SECRET_KEY
├── EMAIL_PASSWORD
├── AWS_SECRET_KEY (opcional)
└── ...
```

### .gitignore
```
.env
.env.local
secrets/
*.pem
*.key
```

## 📝 Política de Senhas

```python
# settings.py
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
        'OPTIONS': {
            'min_length': 8,
        }
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]
```

## 🔍 Validações

### Frontend
- Email válido
- Senha forte
- Inputs sanitizados
- CSRF token

### Backend
- Email único
- Senha hash bcrypt
- Rate limiting por IP
- Validação de tipo

## 📊 Monitoramento

### Ferramentas Recomendadas
- Sentry (error tracking)
- New Relic (performance)
- LogRocket (user sessions)
- Datadog (monitoring)

```python
# settings.py
import sentry_sdk

sentry_sdk.init(
    dsn="https://key@sentry.io/id",
    traces_sample_rate=1.0
)
```

## 🚨 Incident Response

1. **Detecção**: Monitoramento e alertas
2. **Resposta**: Equipe ativada
3. **Investigação**: Logs e dados
4. **Remediação**: Correção
5. **Comunicação**: Notificar usuários
6. **Post-mortem**: Aprender

## 📚 Referências

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Django Security](https://docs.djangoproject.com/en/stable/topics/security/)
- [CWE Top 25](https://cwe.mitre.org/top25/archive/)

## ✅ Auditoria Mensal

- [ ] Revisar permissões de usuários
- [ ] Verificar logs suspeitos
- [ ] Atualizar dependências
- [ ] Testar backups
- [ ] Revisar policies
