import { Link } from 'react-router-dom';
import { Circle, Disc, Wrench, Package } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[500px] overflow-hidden bg-gray-900 text-white">
        <div className="absolute inset-0 opacity-70 bg-gradient-to-br from-[#5c0000] via-black to-[#000000]" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-200">E-commerce Automotivo</p>
          <h1 className="mt-4 text-5xl font-bold leading-tight">Seu e-commerce de peças e pneus</h1>
          <p className="mt-4 max-w-2xl text-slate-200/80">
            Encontre produtos, compare preços e faça pedidos com facilidade. Tudo integrado com backend e carrinho.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/produtos" className="rounded-full bg-[#5c0000] px-6 py-3 text-white shadow-lg hover:bg-[#7c0000] transition">
              Ver produtos
            </Link>
            <Link to="/carrinho" className="rounded-full border border-white/20 px-6 py-3 text-white hover:bg-white/10 transition">
              Ver carrinho
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Categorias de Produtos</h2>
            <p className="text-gray-600">Rápido acesso a pneus, peças de suspensão, buchas e muito mais.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Pneus', icon: Circle },
              { title: 'Buchas', icon: Disc },
              { title: 'Suspensão', icon: Wrench },
              { title: 'Peças', icon: Package },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl bg-white p-8 shadow-sm hover:shadow-lg transition">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#5c0000]/10 text-[#5c0000]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-3 text-gray-600">Encontre ofertas e escolha os melhores itens para o seu carro.</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
