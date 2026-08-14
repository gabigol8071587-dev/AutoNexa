import { Link, useSearchParams } from 'react-router-dom';

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-12 shadow-lg">
        <h1 className="text-4xl font-bold text-gray-900">Compra finalizada com sucesso!</h1>
        <p className="mt-4 text-gray-600">
          {orderId
            ? `Seu pedido #${orderId} foi registrado e estamos processando a confirmação.`
            : 'Seu pedido foi registrado com sucesso. Obrigado pela compra!'}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/produtos"
            className="rounded-full bg-[#5c0000] px-6 py-4 text-white font-semibold hover:bg-[#7c0000] transition"
          >
            Continuar comprando
          </Link>
          <Link
            to="/conta"
            className="rounded-full border border-gray-300 px-6 py-4 text-gray-900 hover:bg-gray-100 transition"
          >
            Ver minha conta
          </Link>
        </div>
      </div>
    </div>
  );
}
