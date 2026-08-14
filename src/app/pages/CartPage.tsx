import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function CartPage() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Carrinho vazio</h1>
        <p className="mt-4 text-gray-600">Adicione produtos ao carrinho para ver aqui.</p>
        <Link to="/produtos" className="mt-6 inline-flex rounded-full bg-[#5c0000] px-6 py-3 text-white hover:bg-[#7c0000] transition">
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Meu carrinho</h1>
          <p className="text-gray-600">Confira os itens adicionados e finalize sua compra.</p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-full border border-gray-300 px-5 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.product.id} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{item.product.name}</h2>
                  <p className="mt-2 text-sm text-gray-600">{item.product.category}</p>
                  <p className="mt-2 font-semibold text-gray-900">R$ {item.product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={item.quantity}
                    min={1}
                    max={item.product.stock_quantity || 99}
                    onChange={(event) => updateQuantity(item.product.id, Number(event.target.value))}
                    className="w-20 rounded-2xl border border-gray-300 px-3 py-2 text-center"
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id)}
                    className="rounded-full bg-red-500 px-4 py-2 text-white hover:bg-red-600 transition"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900">Resumo do pedido</h2>
          <p className="mt-3 text-gray-600">Total de itens: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
          <p className="mt-6 text-3xl font-bold text-gray-900">R$ {cartTotal.toFixed(2)}</p>
          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="mt-8 w-full rounded-full bg-[#5c0000] px-6 py-4 text-white font-semibold hover:bg-[#7c0000] transition"
          >
            Finalizar pedido
          </button>
        </aside>
      </div>
    </div>
  );
}
