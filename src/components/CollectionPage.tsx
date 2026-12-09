import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, formatBDT } from '../data/catalog';
import { CollectionId, Product } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface CollectionPageProps {
  collectionId: CollectionId;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export function CollectionPage({
  collectionId,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickAdd,
}: CollectionPageProps) {
  const config = COLLECTIONS[collectionId];
  const collectionProducts = useMemo(
    () => PRODUCTS.filter((p) => p.collection === collectionId),
    [collectionId]
  );

  const [selectedSeason, setSelectedSeason] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  useEffect(() => {
    setSelectedSeason('ALL');
    setSortOrder('featured');
  }, [collectionId]);

  const showcaseProducts = useMemo(() => {
    const featured = collectionProducts.filter((p) => p.featuredInShowcase);
    return (featured.length > 0 ? featured : collectionProducts).slice(0, 4);
  }, [collectionProducts]);

  const filteredProducts = useMemo(() => {
    const base =
      selectedSeason === 'ALL'
        ? collectionProducts
        : collectionProducts.filter((p) => p.season === selectedSeason);

    if (sortOrder === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [collectionProducts, selectedSeason, sortOrder]);

  const promoOnLeft = collectionId === 'alizeh' || collectionId === 'inayat';

  const scrollToNewArrivals = () => {
    const el = document.getElementById('new-arrivals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-white">
      {/* 1. Wide Collection Hero Banner */}
      <section className="relative w-full h-[280px] sm:h-[360px] lg:h-[420px] overflow-hidden bg-neutral-950">
        <LookbookImage
          src={config.heroImage}
          alt={`${config.name} collection banner`}
          objectPosition={config.heroImagePosition || 'object-center'}
          className="w-full h-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/25"
        />
        <div className="absolute inset-0 max-w-[1400px] mx-auto px-6 lg:px-8 flex flex-col justify-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/80 mb-2">
            Aaron Clothing
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-[0.04em] text-white uppercase mb-2">
            {config.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-lg">
            {config.heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Split Season Showcase + Tall Editorial Promo */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Showcase Grid (8 cols) */}
          <div
            className={`lg:col-span-8 flex flex-col justify-center py-4 ${
              promoOnLeft ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900">
                {config.seasonTitle}
              </h2>
              <div className="w-16 h-[2px] bg-[#E69A7B] mx-auto mt-3" />
            </div>

            <div
              className={`grid gap-4 sm:gap-5 ${
                showcaseProducts.length <= 2
                  ? 'grid-cols-2 max-w-md mx-auto w-full'
                  : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {showcaseProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D51]"
                >
                  <div className="aspect-[3/4] bg-[#EFEFF1] overflow-hidden mb-2.5">
                    <LookbookImage
                      src={product.image}
                      alt={product.title}
                      objectPosition={product.imagePosition}
                      fallbackTitle={product.title}
                      fallbackColor={product.colorway.hex}
                      className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="text-xs sm:text-[13px] font-semibold text-neutral-900 group-hover:text-[#C86D51] transition-colors truncate">
                    {product.title}
                  </h3>
                  <p className="text-xs font-medium text-neutral-600 tabular-nums mt-0.5">
                    {formatBDT(product.price)}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Editorial Promo Poster (4 cols) */}
          <div
            className={`lg:col-span-4 relative min-h-[380px] lg:min-h-[440px] bg-[#141416] text-white p-8 flex flex-col items-center justify-center text-center border border-neutral-800 ${
              promoOnLeft ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="w-full h-full border border-neutral-800/80 p-6 flex flex-col items-center justify-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E69A7B] mb-3">
                {config.promoEyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.04em] text-white uppercase mb-4 max-w-xs">
                {config.promoTitle}
              </h3>
              <p className="text-xs text-neutral-400 max-w-[240px] leading-relaxed mb-7">
                {config.heroSubtitle}
              </p>
              <button
                type="button"
                onClick={scrollToNewArrivals}
                className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-neutral-950 px-6 py-3 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. New Arrivals Catalog & Seasonal Filter Tabs */}
      <section
        id="new-arrivals"
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 border-t border-neutral-100"
      >
        <div className="text-center pt-8 mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#C95E78]">
            New Arrivals
          </h2>
          <div className="w-16 h-[2px] bg-[#E69A7B] mx-auto mt-3" />
        </div>

        {/* Filter Tabs + Sort Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-4 border-b border-neutral-200">
          <div
            role="tablist"
            aria-label="Filter by season"
            className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSeason === 'ALL'}
              onClick={() => setSelectedSeason('ALL')}
              className={`pb-2 text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                selectedSeason === 'ALL'
                  ? 'border-[#E69A7B] text-[#C86D51]'
                  : 'border-transparent text-neutral-600 hover:text-neutral-950'
              }`}
            >
              ALL RELEASES
            </button>
            {config.seasons.map((season) => {
              const active = selectedSeason === season;
              return (
                <button
                  key={season}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSeason(season)}
                  className={`pb-2 text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-[#E69A7B] text-[#C86D51]'
                      : 'border-transparent text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {season}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center md:justify-end gap-3 shrink-0">
            <label htmlFor="sort-select" className="text-xs text-neutral-500 whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="text-xs font-medium text-neutral-800 bg-white border border-neutral-200 px-3 py-2 focus:outline-none focus:border-[#C86D51]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* 2-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-neutral-50 border border-neutral-200">
            <p className="font-serif text-xl text-neutral-800 mb-2">
              No pieces in this seasonal archive right now.
            </p>
            <button
              type="button"
              onClick={() => setSelectedSeason('ALL')}
              className="mt-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C86D51] hover:underline"
            >
              View All {config.name} Releases
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3.5 sm:gap-x-8 md:gap-x-10 gap-y-8 sm:gap-y-12 md:gap-y-14 max-w-5xl mx-auto">
            {filteredProducts.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] bg-[#EFEFF1] overflow-hidden mb-2.5 sm:mb-4">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
                      aria-label={`View ${product.title}`}
                    >
                      <LookbookImage
                        src={product.image}
                        alt={product.title}
                        objectPosition={product.imagePosition}
                        fallbackTitle={product.title}
                        fallbackColor={product.colorway.hex}
                        className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Top-right Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.title} from wishlist`
                          : `Save ${product.title} to wishlist`
                      }
                      className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white/90 hover:bg-white transition-colors shadow-sm ${
                        isSaved ? 'text-[#C86D51]' : 'text-neutral-700'
                      }`}
                    >
                      <Heart
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        fill={isSaved ? 'currentColor' : 'none'}
                        strokeWidth={1.75}
                      />
                    </button>

                    {/* Hover Quick Size Add Bar (desktop/tablet) */}
                    <div className="hidden md:block absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-[2px] p-2.5 shadow-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-150">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-neutral-500">
                          Quick Add Size
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#C86D51] hover:underline"
                        >
                          Full Details
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => onQuickAdd(product, size)}
                            aria-label={`Add ${product.title} size ${size} to bag`}
                            className="flex-1 min-w-[36px] h-8 border border-neutral-300 bg-white hover:bg-neutral-950 hover:text-white hover:border-neutral-950 text-[11px] font-semibold text-neutral-900 transition-colors"
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Clean Metadata & Centered/Clean Title + Price */}
                  <div className="text-center px-1 sm:px-2">
                    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] text-neutral-500 uppercase tracking-[0.06em] sm:tracking-[0.08em] mb-1">
                      <span>{product.styleCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 sm:gap-1.5">
                        <span
                          className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-black/15 inline-block"
                          style={{ backgroundColor: product.colorway.hex }}
                          aria-hidden="true"
                        />
                        {product.colorway.name}
                      </span>
                    </div>
                    <h3 className="text-[13px] sm:text-[15px] leading-snug font-semibold text-neutral-900 group-hover:text-[#C86D51] transition-colors">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="hover:underline underline-offset-4"
                      >
                        {product.title}
                      </button>
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#D16C50] tabular-nums mt-1">
                      {formatBDT(product.price)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
