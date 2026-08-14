import { FormEvent, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { login, register, isAuthenticated, user, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isRegisterMode) {
        await register(email, password, confirmPassword);
        // register redirects to verification page
        return;
      }
      await login(email, password);
      navigate('/produtos');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao autenticar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-gray-200 bg-white p-10 shadow-lg">
        <h1 className="text-3xl font-bold text-gray-900">{isRegisterMode ? 'Criar conta' : 'Entrar'}</h1>
        <p className="mt-3 text-gray-600">
          {isRegisterMode
            ? 'Crie sua conta para comprar e acompanhar seus pedidos.'
            : 'Faça login com seu e-mail e senha.'}
        </p>

        {isAuthenticated && user ? (
          <div className="mt-8 rounded-3xl border border-green-200 bg-green-50 p-6 text-green-900">
            <p className="font-semibold">Você já está logado como {user.email}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-4 rounded-full bg-green-700 px-6 py-3 text-white hover:bg-green-800 transition"
            >
              Sair
            </button>
          </div>
        ) : (
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-gray-900">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="exemplo@gmail.com"
                className="mt-2 w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
              />
            </div>

            <label className="text-sm font-medium text-gray-900">Senha</label>
            <div className="relative mt-2 w-full">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Mínimo 8 caracteres"
                className="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 pr-12 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {isRegisterMode && (
              <>
                <label className="text-sm font-medium text-gray-900">Confirmar senha</label>
                <div className="relative mt-2 w-full">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                    placeholder="Mínimo 8 caracteres"
                    className="w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 pr-12 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-3xl bg-[#5c0000] px-5 py-3 text-white font-semibold transition hover:bg-[#7c0000] disabled:opacity-70"
              disabled={loading}
            >
              {loading ? 'Aguarde...' : isRegisterMode ? 'Criar conta' : 'Entrar'}
            </button>

            <button
              type="button"
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="w-full rounded-3xl border border-gray-300 px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 transition"
            >
              {isRegisterMode ? 'Já possui conta? Entrar' : 'Criar nova conta'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
