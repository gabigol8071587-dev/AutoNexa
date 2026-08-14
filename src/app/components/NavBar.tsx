import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function NavBar() {
  const { cartQuantity } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-xl font-bold text-[#5c0000]">
          E-commerce Teste
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-700">
          <Link to="/" className="hover:text-[#5c0000] transition">
            Início
          </Link>
          <Link to="/produtos" className="hover:text-[#5c0000] transition">
            Produtos
          </Link>
          <Link to="/carrinho" className="hover:text-[#5c0000] transition">
            Carrinho
          </Link>
          <Link to={isAuthenticated ? '/conta' : '/login'} className="hover:text-[#5c0000] transition">
            {isAuthenticated ? 'Minha conta' : 'Entrar'}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
            >
              Sair
            </button>
          ) : null}

          <Link to="/carrinho" className="inline-flex items-center gap-2 rounded-full bg-[#5c0000] px-4 py-2 text-sm text-white hover:bg-[#7c0000] transition">
            <ShoppingCart className="h-4 w-4" />
            <span>{cartQuantity}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
