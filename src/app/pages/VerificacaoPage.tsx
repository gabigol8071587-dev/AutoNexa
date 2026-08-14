import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function VerificacaoPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const emailFromQuery = searchParams.get('email') ?? '';

  const [email, setEmail] = useState(emailFromQuery);
  const [codigo, setCodigo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (emailFromQuery) setEmail(emailFromQuery);
  }, [emailFromQuery]);

  async function handleVerify() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/verificar-email/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, codigo }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'Código inválido');
      }
      // redirect to login with success flag
      navigate('/login?verified=1');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao verificar');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/reenviar-codigo/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || 'Não foi possível reenviar o código');
      }
      // optionally show a message
      alert('Código enviado novamente para ' + email);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao reenviar código');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-gray-200 bg-white p-10 shadow-lg">
        <h1 className="text-3xl font-bold text-gray-900">Verificação de e-mail</h1>
        <p className="mt-3 text-gray-600">Insira o código de 6 dígitos que enviamos para seu e-mail.</p>

        <div className="mt-8 space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-900">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-900">Código (6 dígitos)</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.replace(/[^0-9]/g, ''))}
              className="mt-2 w-full rounded-3xl border border-gray-300 bg-gray-50 px-4 py-3 text-center text-lg font-semibold outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/20"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="button"
            onClick={handleVerify}
            disabled={loading}
            className="w-full rounded-3xl bg-[#5c0000] px-5 py-3 text-white font-semibold transition hover:bg-[#7c0000] disabled:opacity-70"
          >
            {loading ? 'Aguarde...' : 'Verificar'}
          </button>

          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="w-full rounded-3xl border border-gray-300 px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 transition"
          >
            Reenviar código
          </button>
        </div>
      </div>
    </div>
  );
}
