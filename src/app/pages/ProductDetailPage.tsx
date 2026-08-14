import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/api';
import { Produto } from '../types/product';
import { useCart } from '../contexts/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) {
      setError('Produto não informado');
      setLoading(false);
      return;
    }

    fetchProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-12">Carregando produto...</div>;
  }

  if (error || !product) {
    return <div className="container mx-auto px-4 py-12 text-red-600">{error || 'Produto não encontrado'}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl bg-white shadow-lg overflow-hidden">
          <img src={product.image_url} alt={product.name} className="h-[420px] w-full object-cover" />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <span className="inline-flex rounded-full bg-[#5c0000]/10 px-3 py-1 text-sm font-semibold text-[#5c0000]">
              {product.category || 'Produto automotivo'}
            </span>
            <h1 className="mt-6 text-4xl font-bold text-gray-900">{product.name}</h1>
            <p className="mt-4 text-lg text-gray-600">{product.description}</p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Preço</p>
                <p className="text-3xl font-bold text-gray-900">R$ {product.price.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Disponibilidade</p>
                <p className="text-lg font-semibold text-gray-900">{product.in_stock ? 'Em estoque' : 'Indisponível'}</p>
              </div>
            </div>

            <button
              type="button"
              className="mt-8 w-full rounded-full bg-[#5c0000] px-6 py-4 text-white font-semibold transition hover:bg-[#7c0000] disabled:cursor-not-allowed disabled:bg-gray-400"
              disabled={!product.in_stock}
              onClick={() => addToCart(product)}
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
