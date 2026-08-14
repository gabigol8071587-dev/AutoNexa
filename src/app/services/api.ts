import { Produto } from '../types/product';

const API_BASE = '/api/v1';

function getHeaders(token?: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function normalizeProduct(product: any): Produto {
  return {
    ...product,
    price: Number(product.price),
    stock_quantity: Number(product.stock_quantity),
  };
}

function normalizeProductList(data: any): Produto[] {
  if (Array.isArray(data)) {
    return data.map(normalizeProduct);
  }
  if (data && Array.isArray(data.results)) {
    return data.results.map(normalizeProduct);
  }
  return [];
}

export async function fetchProducts(search = '', category?: string): Promise<Produto[]> {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category && category.trim()) params.set('category', category);
  const response = await fetch(`${API_BASE}/public/produtos/${params.toString() ? `?${params.toString()}` : ''}`, {
    headers: getHeaders(),
  });
  if (!response.ok) {
    throw new Error('Erro ao carregar produtos');
  }
  const data = await response.json();
  return normalizeProductList(data);
}

export async function fetchProduct(id: string | number): Promise<Produto> {
  const response = await fetch(`${API_BASE}/public/produtos/${id}/`, {
    headers: getHeaders(),
  });
  if (!response.ok) {
    throw new Error('Produto não encontrado');
  }
  return normalizeProduct(await response.json());
}

export async function placeOrder(shipping_address: string, items: { product: number; quantity: number }[], token: string) {
  const response = await fetch(`${API_BASE}/public/orders/`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify({ shipping_address, items }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data?.items?.[0] || data.detail || 'Falha ao finalizar pedido');
  }
  return response.json();
}

export async function fetchOrders(token: string) {
  const response = await fetch(`${API_BASE}/public/orders/`, {
    headers: getHeaders(token),
  });
  if (!response.ok) {
    throw new Error('Não foi possível carregar pedidos');
  }
  const data = await response.json();
  return Array.isArray(data) ? data : data.results ?? [];
}

export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_BASE}/auth/login/`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    throw new Error('Credenciais incorretas');
  }
  return response.json();
}

export async function registerUser(email: string, password: string, passwordConfirm: string) {
  const response = await fetch(`${API_BASE}/auth/users/`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password, password_confirm: passwordConfirm }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.detail || 'Não foi possível criar conta');
  }
  return response.json();
}

export async function fetchCurrentUser(token: string) {
  const response = await fetch(`${API_BASE}/auth/users/me/`, {
    headers: getHeaders(token),
  });
  if (!response.ok) {
    throw new Error('Não foi possível obter usuário');
  }
  return response.json();
}
