# Frontend Guide - AutoNexa

## 📁 Estrutura

```
frontend/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Componente principal
│   │   └── components/
│   │       ├── figma/           # Componentes Figma
│   │       └── ui/              # Componentes UI
│   ├── main.tsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   ├── theme.css
│   │   └── fonts.css
│   ├── hooks/                   # Custom hooks (criar)
│   ├── services/                # Serviços API (criar)
│   ├── pages/                   # Páginas (criar)
│   ├── context/                 # Context API (criar)
│   └── types/                   # Types TypeScript (criar)
├── public/
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## 🚀 Começar

```bash
cd frontend

# Instalar
npm install

# Rodar em dev
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📦 Componentes Disponíveis

Mais de 30 componentes UI prontos:
- Button, Input, Card, Dialog, Modal
- Form, Tabs, Accordion, Dropdown
- Avatar, Badge, Tooltip, Popover
- E muitos mais em `src/app/components/ui/`

## 🎨 Temas

Tailwind CSS + Custom theme em `src/styles/theme.css`

## 🔗 Conectar com Backend

### 1. Criar serviço de API

```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:8000/api/v1'
});

// Interceptor para JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### 2. Criar auth context

```typescript
// src/context/AuthContext.tsx
import { createContext, useState } from 'react';

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('access_token'));

  const login = async (email, password) => {
    // Chamar backend
  };

  return (
    <AuthContext.Provider value={{ user, token, login }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 3. Criar páginas

```typescript
// src/pages/LoginPage.tsx
import { useState } from 'react';
import api from '../services/api';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const response = await api.post('/auth/login/', {
      email,
      password
    });
    localStorage.setItem('access_token', response.data.access);
    localStorage.setItem('refresh_token', response.data.refresh);
  };

  return (
    <div>
      {/* Seu formulário aqui */}
    </div>
  );
}
```

## 📱 Estrutura Recomendada

```
src/
├── app/                    # Componentes globais
├── components/
│   ├── common/             # Componentes reutilizáveis
│   ├── layouts/            # Layouts (Header, Sidebar, etc)
│   └── ui/                 # Componentes base de UI
├── pages/                  # Páginas
├── services/               # Chamadas API
├── context/                # Context API
├── hooks/                  # Custom hooks
├── types/                  # Tipos TypeScript
├── utils/                  # Funções utilitárias
├── styles/                 # Estilos globais
└── main.tsx
```

## 🧪 Testes

```bash
# Instalar Vitest e Testing Library
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Rodar testes
npm run test
```

## 🔒 Variáveis de Ambiente

Criar `.env.local`:
```
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=AutoNexa
```

## ✅ Checklist

- [ ] Setup inicial (`npm install`)
- [ ] Conectar com backend (criar `services/api.ts`)
- [ ] Criar autenticação (Context ou Redux)
- [ ] Criar páginas principais
- [ ] Adicionar testes
- [ ] Configurar TypeScript types
- [ ] Setup CI/CD
