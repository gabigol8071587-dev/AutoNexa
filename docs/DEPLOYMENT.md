# Deployment - AutoNexa

## 🚀 Pré-requisitos

- Servidor Linux (Ubuntu 20.04+)
- Python 3.10+
- PostgreSQL 12+
- Nginx
- Docker (opcional)

## 📦 Deploy com Docker

### 1. Criar Dockerfile

```dockerfile
# backend/Dockerfile
FROM python:3.10

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
```

### 2. Docker Compose

```yaml
# config/docker-compose.yml
version: '3.8'

services:
  db:
    image: postgres:14
    environment:
      POSTGRES_DB: autonexa
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ../backend
    command: >
      sh -c "python manage.py migrate &&
             gunicorn config.wsgi:application --bind 0.0.0.0:8000"
    volumes:
      - ../backend:/app
    ports:
      - "8000:8000"
    depends_on:
      - db
    environment:
      DEBUG: "False"
      DB_ENGINE: django.db.backends.postgresql
      DB_NAME: autonexa
      DB_USER: postgres
      DB_PASSWORD: password
      DB_HOST: db
      DB_PORT: 5432

  frontend:
    build: ../frontend
    ports:
      - "5173:5173"

  nginx:
    image: nginx:latest
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend

volumes:
  postgres_data:
```

### 3. Rodar

```bash
cd config
docker-compose up -d
```

## 🖥️ Deploy Manual (VPS)

### 1. SSH no servidor

```bash
ssh user@seu-servidor.com
```

### 2. Instalar dependências

```bash
sudo apt update
sudo apt install -y python3-pip python3-venv postgresql nginx git

# Node.js (para frontend)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### 3. Clonar projeto

```bash
git clone https://github.com/seu-usuario/AUTONEXA.git
cd AUTONEXA
```

### 4. Setup Backend

```bash
cd backend

# Ambiente
python3 -m venv venv
source venv/bin/activate

# Instalar
pip install -r requirements.txt

# Criar .env
nano .env
```

Exemplo `.env`:
```
DEBUG=False
SECRET_KEY=sua-chave-segura-aqui
DB_ENGINE=django.db.backends.postgresql
DB_NAME=autonexa
DB_USER=postgres
DB_PASSWORD=senha-segura
DB_HOST=localhost
DB_PORT=5432
ALLOWED_HOSTS=seu-dominio.com,www.seu-dominio.com
CORS_ALLOWED_ORIGINS=https://seu-dominio.com
```

### 5. Migrations

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py collectstatic --noinput
```

### 6. Setup Frontend

```bash
cd ../frontend

npm install
npm run build
```

### 7. Gunicorn (Backend)

```bash
# Instalar
pip install gunicorn

# Testar
gunicorn config.wsgi:application --bind 0.0.0.0:8000

# Daemon
gunicorn config.wsgi:application \
  --bind 0.0.0.0:8000 \
  --workers 4 \
  --daemon \
  --log-file /var/log/gunicorn.log
```

### 8. Nginx Config

```bash
sudo nano /etc/nginx/sites-available/autonexa
```

```nginx
upstream backend {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    client_max_body_size 20M;

    # Backend
    location /api/ {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /admin/ {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /static/ {
        alias /home/user/AUTONEXA/backend/staticfiles/;
    }

    location /media/ {
        alias /home/user/AUTONEXA/backend/media/;
    }

    # Frontend
    location / {
        root /home/user/AUTONEXA/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

# HTTPS
server {
    listen 443 ssl http2;
    server_name seu-dominio.com www.seu-dominio.com;

    ssl_certificate /etc/letsencrypt/live/seu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/seu-dominio.com/privkey.pem;

    # ... (mesmo config acima)
}
```

### 9. SSL com Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d seu-dominio.com -d www.seu-dominio.com
```

### 10. Systemd Service

```bash
sudo nano /etc/systemd/system/autonexa-backend.service
```

```ini
[Unit]
Description=AutoNexa Backend
After=network.target

[Service]
User=www-data
WorkingDirectory=/home/user/AUTONEXA/backend
ExecStart=/home/user/AUTONEXA/backend/venv/bin/gunicorn \
  config.wsgi:application \
  --bind 0.0.0.0:8000 \
  --workers 4
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl start autonexa-backend
sudo systemctl enable autonexa-backend
```

### 11. Nginx

```bash
sudo ln -s /etc/nginx/sites-available/autonexa /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 🔄 CI/CD (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SERVER_SSH_KEY }}
          script: |
            cd ~/AUTONEXA
            git pull origin main
            cd backend
            source venv/bin/activate
            pip install -r requirements.txt
            python manage.py migrate
            python manage.py collectstatic --noinput
            sudo systemctl restart autonexa-backend
            
            cd ../frontend
            npm install
            npm run build
            sudo systemctl restart nginx
```

## 📊 Monitoramento

### Verificar Status

```bash
# Backend
curl http://localhost:8000/admin/

# Logs Gunicorn
tail -f /var/log/gunicorn.log

# Logs Nginx
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Status de Processos
ps aux | grep gunicorn
ps aux | grep nginx
```

### Backup

```bash
# Database
pg_dump -U postgres autonexa > backup.sql

# Arquivo
tar -czf backup.tar.gz /home/user/AUTONEXA
```

## ⚠️ Checklist Final

- [ ] `DEBUG = False`
- [ ] `SECRET_KEY` seguro
- [ ] Database backup
- [ ] SSL/HTTPS ativado
- [ ] Rate limiting
- [ ] Logs configurados
- [ ] Monitoramento ativo
- [ ] CDN para assets (opcional)
- [ ] Email configurado
- [ ] Backup automático
