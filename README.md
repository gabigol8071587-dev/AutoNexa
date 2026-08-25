# 🚗 AutoNexa

> Plataforma full-stack de e-commerce automotivo desenvolvida para oferecer uma experiência moderna na busca e compra de produtos e peças automotivas.

## 📋 Sobre o projeto

O **AutoNexa** é uma plataforma de e-commerce voltada para o mercado automotivo, desenvolvida com uma arquitetura full-stack utilizando **React** no frontend e **Django** no backend.

O projeto utiliza uma estrutura de **monorepo**, mantendo frontend, backend, documentação, configurações e scripts de automação organizados em um único repositório.

A aplicação também conta com recursos de **Inteligência Artificial**, explorando o uso de tecnologias modernas para aprimorar a experiência do usuário e tornar a plataforma mais inteligente.

## ✨ Funcionalidades

- 🛒 Catálogo de produtos automotivos
- 🔎 Busca e navegação de produtos
- 👤 Sistema de usuários
- 🔐 Autenticação com JWT
- 🔄 Refresh Tokens
- 👥 Controle de acesso baseado em funções (RBAC)
- 📋 Registro de atividades e auditoria
- 🌐 API REST
- 📱 Interface responsiva
- 🤖 Recursos de Inteligência Artificial
- ⚙️ Configuração para ambientes de desenvolvimento e produção

## 🏗️ Estrutura do projeto

```text
AutoNexa/
├── frontend/
├── backend/
├── docs/
├── config/
├── scripts/
└── README.md
```

## 🛠️ Tecnologias utilizadas

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS

### Backend
- Python + Django 4.2
- Django REST Framework
- JWT Authentication

### Banco de dados
- PostgreSQL (produção)
- SQLite (desenvolvimento)

### Infraestrutura
- Docker + Docker Compose
- Nginx
- Git + GitHub

## 🔐 Segurança

- 🔑 Autenticação JWT
- 🔄 Refresh Tokens
- 👥 RBAC
- 🌐 CORS configurado
- 📝 Auditoria de atividades
- 🔒 Variáveis de ambiente

## 🚀 Como executar

### Windows
```bash
scripts\setup.bat
```

### Linux / macOS
```bash
bash scripts/setup.sh
```

## 👨‍💻 Autor

**Gabriel Alves**

Estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor em formação, com foco em desenvolvimento Full Stack.