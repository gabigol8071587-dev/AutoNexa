import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { Produto } from '../types/product';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Produto;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative h-72 overflow-hidden rounded-t-3xl bg-gray-100">
        <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <span className="inline-flex rounded-full bg-[#5c0000]/10 px-3 py-1 text-xs font-semibold text-[#5c0000]">
          {product.category || 'Sem categoria'}
        </span>
        <Link to={`/produtos/${product.id}`} className="block mt-4 text-2xl font-semibold text-gray-900 hover:text-[#5c0000] transition">
          {product.name}
        </Link>
        <p className="mt-3 text-sm leading-6 text-gray-600">{product.description}</p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xl font-bold text-gray-900">R$ {product.price.toFixed(2)}</p>
            <p className="text-sm text-gray-600">{product.in_stock ? 'Em estoque' : 'Indisponível'}</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-[#5c0000] px-4 py-3 text-sm font-semibold text-white hover:bg-[#7c0000] transition"
            onClick={() => addToCart(product)}
            disabled={!product.in_stock}
          >
            <ShoppingCart className="h-4 w-4" />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
