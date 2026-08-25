import { useEffect, useMemo, useState } from 'react';
import { CreditCard, Lock, Mail, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { placeOrder } from '../services/api';

type ShippingOption = 'standard' ;
type PaymentMethod = 'card' | 'pix' | 'boleto';

const shippingOptions: Record<ShippingOption, { label: string; price: number; description: string }> = {
  standard: { label: 'Frete a calcular', price: 0, description: 'O valor será informado pelo vendedor após a confirmação' },
};
const paymentMethods: Record<PaymentMethod, { label: string; subtitle: string }> = {
  card: { label: 'Cartão de crédito', subtitle: 'Visa, Mastercard, Elo' },
  pix: { label: 'Pix com QR code', subtitle: 'Pagamento instantâneo' },
  boleto: { label: 'Boleto', subtitle: 'Pagamento em até 3 dias úteis' },
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { accessToken, isAuthenticated } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [activeStep, setActiveStep] = useState(1);
  const [orderExpanded, setOrderExpanded] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [cep, setCep] = useState('');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [complement, setComplement] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [shippingOption, setShippingOption] = useState<ShippingOption>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [installments, setInstallments] = useState('1');
  const [coupon, setCoupon] = useState('');
  const [cepLoading, setCepLoading] = useState(false);
  const [cepError, setCepError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const cleanedCep = cep.replace(/\D/g, '');
    if (cleanedCep.length !== 8) {
      setCepError(null);
      return;
    }

    const controller = new AbortController();
    async function fetchCep() {
      setCepLoading(true);
      setCepError(null);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`, {
          signal: controller.signal,
        });
        const data = await response.json();
        if (data.erro) {
          setCepError('CEP inválido. Verifique e tente novamente.');
          setStreet('');
          setNeighborhood('');
          setCity('');
          setState('');
          return;
        }
        setStreet(`${data.logradouro || ''}`);
        setNeighborhood(data.bairro || '');
        setCity(data.localidade || '');
        setState(data.uf || '');
      } catch (error) {
        if ((error as { name?: string }).name !== 'AbortError') {
          setCepError('Erro ao buscar CEP. Tente novamente.');
        }
      } finally {
        setCepLoading(false);
      }
    }

    fetchCep();
    return () => controller.abort();
  }, [cep]);

  const shippingPrice = useMemo(() => shippingOptions[shippingOption].price, [shippingOption]);
  const totalWithShipping = cartTotal + shippingPrice;

  const addressString = `${firstName} ${lastName}, ${street}, ${number}${complement ? `, ${complement}` : ''}, ${neighborhood ? `${neighborhood}, ` : ''}${city} - ${state}, CEP ${cep}`;

  const orderItems = cartItems.map((item) => ({ product: item.product.id, quantity: item.quantity }));

  const handleStepOne = () => {
    if (!firstName || !lastName || !email || !cep || !street || !number || !city || !state) {
      setFormError('Preencha todos os campos obrigatórios do endereço.');
      return;
    }
    setFormError(null);
    setActiveStep(2);
  };

  const handlePlaceOrder = async () => {
    setFormError(null);
    if (paymentMethod === 'card' && (!cardHolder || !cardNumber || !expiry || !cvv)) {
      setFormError('Preencha os dados do cartão para continuar.');
      return;
    }
    if (!accessToken) {
      setFormError('Token de acesso não encontrado. Faça login novamente.');
      return;
    }

    setOrderLoading(true);
    try {
      await placeOrder(addressString, orderItems, accessToken);
      clearCart();
      setOrderSuccess(true);
      setActiveStep(3);
    } catch (error) {
setFormError(error instanceof Error ? error.message : typeof error === 'string' ? error : 'Falha ao finalizar pedido');    } finally {
      setOrderLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (cartItems.length === 0 && !orderSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Carrinho vazio</h1>
        <p className="mt-4 text-gray-600">Adicione produtos ao carrinho antes de finalizar o pedido.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-xl lg:p-10">
        <div className="mb-10 rounded-3xl bg-[#f7f2f1] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#5c0000]/80">Checkout AutoNexa</p>
              <h1 className="mt-2 text-3xl font-semibold text-gray-950">Finalize seu pedido em 3 etapas</h1>
            </div>
            <div className="grid w-full gap-3 lg:w-auto lg:grid-cols-3">
              {['Envio', 'Pagamento', 'Confirmação'].map((label, index) => {
                const step = index + 1;
                const active = activeStep === step;
                const completed = activeStep > step || orderSuccess;
                return (
                  <div key={label} className="flex items-center gap-3 rounded-3xl border px-4 py-3 text-sm font-medium" style={{ borderColor: completed ? '#5c0000' : '#ddd' }}>
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${completed ? 'bg-[#5c0000] text-white' : active ? 'border border-[#5c0000] text-[#5c0000]' : 'border border-gray-300 text-gray-500'}`}>
                      {step}
                    </span>
                    <span className={completed ? 'text-[#5c0000]' : active ? 'text-gray-950' : 'text-gray-500'}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-8">
            <div className="rounded-[28px] border border-gray-200 bg-[#fff7f6] p-8 shadow-sm">
              {activeStep === 1 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-950">1. Endereço de entrega</h2>
                  <p className="mt-2 text-gray-600">Informe onde deseja receber sua encomenda.</p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Nome</span>
                      <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="João" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Sobrenome</span>
                      <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="Silva" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700 sm:col-span-2">
                      <span>Email</span>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="email@exemplo.com" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>CEP</span>
                      <input value={cep} onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="00000000" />
                      {cepLoading ? <span className="text-xs text-[#5c0000]">Buscando CEP...</span> : cepError ? <span className="text-xs text-red-600">{cepError}</span> : null}
                    </label>
                    <label className="space-y-2 text-sm text-gray-700 sm:col-span-2">
                      <span>Endereço</span>
                      <input value={street} onChange={(e) => setStreet(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="Rua das Flores" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Número</span>
                      <input value={number} onChange={(e) => setNumber(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="123" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Complemento</span>
                      <input value={complement} onChange={(e) => setComplement(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="Apto 456" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Cidade</span>
                      <input value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="São Paulo" />
                    </label>
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Estado</span>
                      <input value={state} onChange={(e) => setState(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="SP" />
                    </label>
                  </div>

                  <div className="mt-8 rounded-3xl border border-[#5c0000]/20 bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-950">Opções de entrega</h3>
                    <div className="mt-4 grid gap-3">
                      {Object.entries(shippingOptions).map(([key, option]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setShippingOption(key as ShippingOption)}
                          className={`flex items-center justify-between rounded-3xl border px-5 py-4 text-left transition ${shippingOption === key ? 'border-[#5c0000] bg-[#fdecec]' : 'border-gray-200 bg-white hover:border-[#5c0000]/70'}`}>
                          <div>
                            <p className="font-semibold text-gray-900">{option.label}</p>
                            <p className="text-sm text-gray-600">{option.description}</p>
                          </div>
                          <span className="text-sm font-semibold text-[#5c0000]">{option.price === 0 ? 'A calcular' : `R$ ${option.price.toFixed(2)}`}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-600">Total com frete: <span className="font-semibold text-gray-950">R$ {totalWithShipping.toFixed(2)}</span></p>
                    <button type="button" onClick={handleStepOne} className="inline-flex items-center justify-center rounded-full bg-[#5c0000] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c0000]">
                      Continuar para pagamento
                    </button>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-950">2. Forma de pagamento</h2>
                  <p className="mt-2 text-gray-600">Escolha a forma de pagamento e finalize seu pedido.</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {Object.entries(paymentMethods).map(([key, method]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPaymentMethod(key as PaymentMethod)}
                        className={`rounded-3xl border p-5 text-left transition ${paymentMethod === key ? 'border-[#5c0000] bg-[#fdecec]' : 'border-gray-200 bg-white hover:border-[#5c0000]/70'}`}>
                        <p className="font-semibold text-gray-900">{method.label}</p>
                        <p className="mt-2 text-sm text-gray-600">{method.subtitle}</p>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <label className="space-y-2 text-sm text-gray-700">
                        <span>Nome no cartão</span>
                        <input value={cardHolder} onChange={(e) => setCardHolder(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="João da Silva" />
                      </label>
                      <label className="space-y-2 text-sm text-gray-700 sm:col-span-2">
                        <span>Número do cartão</span>
                        <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="0000 0000 0000 0000" />
                      </label>
                      <label className="space-y-2 text-sm text-gray-700">
                        <span>Validade</span>
                        <input value={expiry} onChange={(e) => setExpiry(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="MM/AA" />
                      </label>
                      <label className="space-y-2 text-sm text-gray-700">
                        <span>CVV</span>
                        <input value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="123" />
                      </label>
                      <label className="space-y-2 text-sm text-gray-700 sm:col-span-2">
                        <span>Parcelamento</span>
                        <select value={installments} onChange={(e) => setInstallments(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15">
                          <option value="1">1x sem juros</option>
                          <option value="2">2x sem juros</option>
                          <option value="3">3x sem juros</option>
                          <option value="4">4x sem juros</option>
                          <option value="5">5x sem juros</option>
                          <option value="6">6x sem juros</option>
                          <option value="10">10x sem juros</option>
                        </select>
                      </label>
                    </div>
                  )}

                  {paymentMethod === 'pix' && (
                    <div className="mt-8 rounded-3xl border border-dashed border-[#5c0000] bg-white p-6 text-center">
                      <p className="text-lg font-semibold text-gray-950">PIX com QR code</p>
                      <p className="mt-2 text-sm text-gray-600">Leia o QR code no app do seu banco para pagar rapidamente.</p>
                      <div className="mx-auto mt-6 h-40 w-40 rounded-3xl bg-[#f9e8e7]" />
                    </div>
                  )}

                  {paymentMethod === 'boleto' && (
                    <div className="mt-8 rounded-3xl border border-[#5c0000] bg-white p-6">
                      <p className="text-lg font-semibold text-gray-950">Boleto bancário</p>
                      <p className="mt-2 text-sm text-gray-600">Gere o boleto e pague em até 3 dias úteis.</p>
                    </div>
                  )}

                  <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto]">
                    <label className="space-y-2 text-sm text-gray-700">
                      <span>Cupom de desconto</span>
                      <input value={coupon} onChange={(e) => setCoupon(e.target.value)} className="w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#5c0000] focus:ring-2 focus:ring-[#5c0000]/15" placeholder="AUTONEXA10" />
                    </label>
                    <button type="button" className="inline-flex items-center justify-center rounded-full bg-[#5c0000] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c0000]">
                      Aplicar
                    </button>
                  </div>

                  {formError && <p className="mt-4 text-sm text-red-600">{formError}</p>}

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button type="button" onClick={() => setActiveStep(1)} className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#5c0000]/70">
                      Voltar para endereço
                    </button>
                    <button type="button" disabled={orderLoading} onClick={handlePlaceOrder} className="inline-flex items-center justify-center rounded-full bg-[#5c0000] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c0000] disabled:cursor-not-allowed disabled:opacity-70">
                      {orderLoading ? 'Finalizando pedido...' : 'Finalizar pedido'}
                    </button>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="rounded-[28px] border border-[#5c0000] bg-[#fdf0ef] p-10 text-center">
                  <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#5c0000] text-white shadow-lg">
                    <span className="text-4xl">✓</span>
                  </div>
                  <h2 className="text-3xl font-semibold text-gray-950">Pedido confirmado!</h2>
                  <p className="mt-4 text-gray-600">Seu pedido foi recebido com sucesso e está em processamento.</p>
                  <p className="mt-6 text-sm text-gray-500">Você receberá um email com os detalhes do pedido em breve.</p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
              <button type="button" onClick={() => setOrderExpanded((prev) => !prev)} className="flex w-full items-center justify-between text-left">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[#5c0000]/80">Resumo do pedido</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-950">{cartItems.length} itens</p>
                </div>
                <span className="text-sm font-semibold text-[#5c0000]">{orderExpanded ? 'Ocultar' : 'Mostrar'}</span>
              </button>
              {orderExpanded && (
                <div className="mt-6 space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4 rounded-3xl bg-[#faf5f4] p-4">
                      <img src={item.product.image_url} alt={item.product.name} className="h-20 w-20 rounded-3xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900">{item.product.name}</p>
                        <p className="mt-1 text-sm text-gray-600">{item.quantity}x</p>
                      </div>
                      <p className="text-sm font-semibold text-[#5c0000]">R$ {(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6 space-y-3 border-t border-gray-200 pt-5">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Frete</span>
                  <span>{shippingPrice === 0 ? 'A calcular' : `R$ ${shippingPrice.toFixed(2)}`}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-gray-950">
                  <span>Total</span>
                  <span>R$ {totalWithShipping.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border-t border-gray-200 bg-white p-6 text-sm text-gray-700">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#5c0000]/90">Benefícios AutoNexa</p>
              <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5c0000] text-white">
                    <Lock className="h-4 w-4" />
                  </span>
                  <span className="font-medium">Compra segura</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5c0000] text-white">
                    <CreditCard className="h-4 w-4" />
                  </span>
                  <span className="font-medium">10x sem juros</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
