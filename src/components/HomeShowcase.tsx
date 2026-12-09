import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_SLIDES,
  HOME_SPLIT_TILES,
  PRODUCTS,
  STORE_FAQS,
  formatBDT,
} from '../data/catalog';
import { CollectionId, Product } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface HomeShowcaseProps {
  onSelectCollection: (collection: CollectionId) => void;
  onOpenProduct: (product: Product) => void;
}

export function HomeShowcase({
  onSelectCollection,
  onOpenProduct,
}: HomeShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = PRODUCTS.filter((p) =>
    [
      'dx-mwj803a',
      'az-alz1601',
      'dx-mwj804',
      'in-502',
      'im-402',
      'az-alz1603',
      'ee-701',
      'ee-702',
    ].includes(p.id)
  );

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <main>
      {/* 1. Full-Bleed Editorial Hero Slider */}
      <section
        aria-label="Seasonal Campaign Carousel"
        className="relative w-full h-[520px] sm:h-[600px] lg:h-[660px] overflow-hidden bg-neutral-950"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeSlide}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <LookbookImage
              src={slide.image}
              alt={`${slide.title} campaign lookbook`}
              objectPosition={slide.imagePosition}
              className="w-full h-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20"
            />
          </div>
        ))}

        {/* Centered Active Slide Typography */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-12 sm:px-16">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white/85 mb-3">
            {currentSlide.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.04em] text-white uppercase max-w-3xl mb-4">
            {currentSlide.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl mb-7 leading-relaxed">
            {currentSlide.subtitle}
          </p>
          <button
            type="button"
            onClick={() => onSelectCollection(currentSlide.id)}
            className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-neutral-950 px-7 py-3.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span>{currentSlide.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous campaign slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/35 hover:bg-black/65 text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next campaign slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/35 hover:bg-black/65 text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicator Bars */}
        <div className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View slide ${idx + 1}: ${slide.title}`}
              className={`h-[3px] transition-all duration-200 ${
                idx === activeSlide
                  ? 'w-10 bg-white'
                  : 'w-5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Edge-to-Edge 2-Column Editorial Collection Showcase */}
      <section aria-label="Featured Collections" className="grid grid-cols-1 md:grid-cols-2">
        {HOME_SPLIT_TILES.map((tile) => (
          <article
            key={tile.id}
            className="relative h-[460px] sm:h-[520px] lg:h-[580px] overflow-hidden group bg-neutral-900"
          >
            <LookbookImage
              src={tile.image}
              alt={`${tile.title} collection editorial`}
              objectPosition={tile.imagePosition}
              className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.05em] text-white uppercase mb-2">
                {tile.title}
              </h2>
              <p className="text-xs sm:text-sm text-white/85 tracking-wide mb-6 max-w-sm">
                {tile.subtitle}
              </p>
              <button
                type="button"
                onClick={() => onSelectCollection(tile.id)}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-neutral-100 text-neutral-950 px-6 py-3 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{tile.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* 3. Season Signatures Preview Strip (4-Column Grid) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-neutral-200">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C86D51] mb-2">
              Curated Highlights
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900">
              Season Signature Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCollection('denimx')}
            className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-800 hover:text-[#C86D51] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Explore All Collections →
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onOpenProduct(product)}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D51]"
            >
              <div className="relative aspect-[3/4] bg-[#EFEFF1] overflow-hidden mb-2.5 sm:mb-3.5">
                <LookbookImage
                  src={product.image}
                  alt={product.title}
                  objectPosition={product.imagePosition}
                  fallbackTitle={product.title}
                  fallbackColor={product.colorway.hex}
                  className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.08em] sm:tracking-[0.1em] uppercase text-neutral-500 mb-0.5 sm:mb-1 truncate">
                {product.collection} · {product.styleCode}
              </p>
              <h3 className="text-[13px] sm:text-[15px] font-semibold text-neutral-900 group-hover:text-[#C86D51] transition-colors truncate">
                {product.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-neutral-700 tabular-nums mt-1">
                {formatBDT(product.price)}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Client Care & Shopping FAQ */}
      <section className="bg-[#F8F8F7] border-t border-neutral-200 py-16">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C86D51] mb-2">
              Client Service
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900">
              Delivery, Sizing & Exchange
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-white px-5 sm:px-8">
            {STORE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-neutral-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-neutral-600 leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
