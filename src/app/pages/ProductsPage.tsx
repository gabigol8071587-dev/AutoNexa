import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../services/api';
import { Produto } from '../types/product';
import ProductCard from '../components/ProductCard';

const categories = ['Todos', 'Pneus', 'Peças', 'Suspensão'];

export default function ProductsPage() {
  const [products, setProducts] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');

  const selectedCategory = category === 'Todos' ? '' : category;

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProducts(search, selectedCategory)
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, selectedCategory]);

  const productCount = useMemo(() => products.length, [products]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Produtos</h1>
          <p className="text-gray-600">Use a busca para encontrar produtos rapidamente.</p>
        </div>
        <div className="grid w-full gap-4 md:max-w-2xl md:grid-cols-[1fr_200px]">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar produto por nome, categoria ou descrição"
            className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-between gap-4 rounded-3xl bg-[#5c0000] px-6 py-5 text-white shadow-sm">
        <p className="text-sm font-semibold">Produtos encontrados: {productCount}</p>
        {search && <p className="text-sm text-gray-200">Buscando por "{search}"</p>}
      </div>

      {loading ? (
        <p className="text-gray-600">Carregando produtos...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
