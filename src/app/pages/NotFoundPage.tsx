import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-bold text-gray-900">404</h1>
      <p className="mt-4 text-xl text-gray-600">Página não encontrada.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-[#5c0000] px-6 py-3 text-white hover:bg-[#7c0000] transition">
        Voltar para o início
      </Link>
    </div>
  );
}
