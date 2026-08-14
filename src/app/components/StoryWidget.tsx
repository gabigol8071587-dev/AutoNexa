import { useRef, useState, type TouchEvent } from 'react';
import { Instagram, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';

const instagramStories = [
  {
    id: 'story-1',
    title: 'Novas chegadas',
    subtitle: 'Pneus e peças em destaque',
    image:
      'https://images.unsplash.com/photo-1593529467229-54fae8efa766?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'story-2',
    title: 'Promoções da semana',
    subtitle: 'Descontos para seu carro',
    image:
      'https://images.unsplash.com/photo-1517301141688-9f2f25e72c0b?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'story-3',
    title: 'Dicas de manutenção',
    subtitle: 'Cuide do seu veículo',
    image:
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'story-4',
    title: 'Revisão rápida',
    subtitle: 'Roua e suspensão impecáveis',
    image:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'story-5',
    title: 'Troca de óleo',
    subtitle: 'Serviço rápido e confiável',
    image:
      'https://images.unsplash.com/photo-1518991791754-df5391321b02?auto=format&fit=crop&w=640&q=80',
  },
];

export default function StoryWidget() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselMode = instagramStories.length > 3;

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const nextStory = () => {
    setActiveIndex((current) => (current + 1) % instagramStories.length);
  };

  const previousStory = () => {
    setActiveIndex((current) => (current - 1 + instagramStories.length) % instagramStories.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0].clientX;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) {
      return;
    }

    const distance = touchStartXRef.current - touchEndXRef.current;

    if (Math.abs(distance) > minSwipeDistance) {
      if (distance > 0) {
        nextStory();
      } else {
        previousStory();
      }
    }

    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed right-4 top-24 z-50 flex h-14 items-center gap-2 rounded-full bg-[#140606]/95 px-4 text-sm font-semibold text-white shadow-2xl transition-all duration-300 hover:bg-[#0f0a0d]/95 md:hidden ${
          isOpen ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
        }`}
      >
        <Instagram className="h-5 w-5 text-pink-400" />
        Stories
      </button>

      <aside
        className={`fixed right-4 top-24 z-50 hidden w-[320px] rounded-[28px] border border-white/20 bg-white/95 shadow-2xl backdrop-blur-xl transition-all duration-300 md:block lg:right-6 ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-[160%] opacity-0'
        }`}
      >
        <div className="overflow-hidden rounded-[28px] bg-[#140606] text-white shadow-xl">
          <div className="flex items-center justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-pink-500 via-orange-400 to-yellow-300 text-[#140606] shadow-lg">
                <Instagram className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-gray-300">Instagram Stories</p>
                <p className="text-base font-semibold">Conteúdo ao vivo</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-3xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-white transition hover:bg-white/20"
              >
                Ocultar
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Fechar stories"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3 px-4 pb-4">
            {carouselMode ? (
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-sm">
                <div
                    className="relative h-64 overflow-hidden"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                  >
                  <div
                    className="flex h-full transition-transform duration-500"
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                  >
                    {instagramStories.map((story) => (
                      <div key={story.id} className="min-w-full">
                        <div className="relative h-full overflow-hidden">
                          <img src={story.image} alt={story.title} className="h-full w-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        </div>
                        <div className="space-y-2 p-4">
                          <p className="text-base font-semibold text-white">{story.title}</p>
                          <p className="text-sm text-gray-300">{story.subtitle}</p>
                          <button
                            type="button"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
                          >
                            Abrir story <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-3">
                  <button
                    type="button"
                    onClick={previousStory}
                    className="rounded-full bg-black/30 p-2 text-white transition hover:bg-black/50"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextStory}
                    className="rounded-full bg-black/30 p-2 text-white transition hover:bg-black/50"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 border-t border-white/10 bg-[#140606]/80 px-4 py-3">
                  {instagramStories.map((story, index) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        index === activeIndex ? 'bg-white' : 'bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              instagramStories.map((story) => (
                <article
                  key={story.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={story.image} alt={story.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </div>
                  <div className="space-y-2 p-4">
                    <p className="text-base font-semibold text-white">{story.title}</p>
                    <p className="text-sm text-gray-300">{story.subtitle}</p>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
                    >
                      Abrir story <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </aside>

      {isOpen ? null : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed right-4 top-24 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#140606]/95 text-white shadow-2xl transition hover:bg-[#0f0a0d]/95 md:flex lg:right-6"
          aria-label="Abrir stories"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
