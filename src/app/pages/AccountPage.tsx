import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchOrders } from '../services/api';

interface OrderItem {
  product: number;
  product_name: string;
  quantity: number;
  price: number;
}

interface OrderSummary {
  id: number;
  total: string;
  status: string;
  shipping_address: string;
  is_paid: boolean;
  created_at: string;
  items: OrderItem[];
}

export default function AccountPage() {
  const { user, accessToken, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchOrders(accessToken)
      .then((data) => setOrders(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [accessToken]);

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Acesse sua conta</h1>
        <p className="mt-4 text-gray-600">Faça login para ver seus pedidos e acompanhar compras.</p>
        <Link to="/login" className="mt-6 inline-flex rounded-full bg-[#5c0000] px-6 py-3 text-white hover:bg-[#7c0000] transition">
          Entrar na conta
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-bold text-gray-900">Minha conta</h1>
        <p className="mt-2 text-gray-600">Você está logado como {user?.email}.</p>
      </div>

      <section className="mt-10 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Meus pedidos</h2>
            <p className="mt-2 text-gray-600">Acompanhe o histórico e status das compras.</p>
          </div>
          <p className="text-sm text-gray-500">Total de pedidos: {orders.length}</p>
        </div>

        {loading ? (
          <p className="mt-6 text-gray-600">Carregando pedidos...</p>
        ) : error ? (
          <p className="mt-6 text-red-600">{error}</p>
        ) : orders.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-gray-50 p-8 text-center text-gray-600">
            Nenhum pedido encontrado. Veja nossos produtos e faça sua primeira compra.
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-500">Pedido #{order.id}</p>
                    <p className="mt-1 text-xl font-semibold text-gray-900">R$ {Number(order.total).toFixed(2)}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-sm text-gray-600">Status: {order.status}</p>
                    <p className="text-sm text-gray-600">Pago: {order.is_paid ? 'Sim' : 'Não'}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">Endereço de entrega</h3>
                    <p className="mt-2 text-gray-600 whitespace-pre-line">{order.shipping_address || 'Não informado'}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Itens</h3>
                    <ul className="mt-2 space-y-3 text-gray-600">
                      {order.items.map((item, index) => (
                        <li key={index} className="rounded-2xl bg-white p-3 shadow-sm">
                          <p className="font-semibold text-gray-900">{item.product_name}</p>
                          <p className="text-sm">Quantidade: {item.quantity}</p>
                          <p className="text-sm">Preço unitário: R$ {Number(item.price).toFixed(2)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
