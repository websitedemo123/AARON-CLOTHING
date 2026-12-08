import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ActivePage, CollectionId, CustomerProfile } from '../types/store';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  cartCount: number;
  wishlistCount: number;
  customer: CustomerProfile | null;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
}

const NAV_ITEMS: Array<{ id: CollectionId; label: string }> = [
  { id: 'east-end', label: 'EAST-END WEAR' },
  { id: 'denimx', label: 'DENIMX' },
  { id: 'iman', label: 'IMAN' },
  { id: 'alizeh', label: 'ALIZEH' },
  { id: 'inayat', label: 'INAYAT' },
];

export function Header({
  activePage,
  onNavigate,
  cartCount,
  wishlistCount,
  customer,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAuth,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: ActivePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D51]"
          aria-label="Aaron Clothing Home"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="18" cy="18" r="17" fill="#111113" />
            <path
              d="M11 25C13.5 18.5 16.5 11.5 19.2 9.5C20.5 8.5 21.8 10.5 22.8 15C23.8 19.5 24.8 23.2 26.5 24.5"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M11.5 19.5C16.5 18.5 21.5 17.5 26 17"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[13px] font-bold tracking-[0.26em] text-neutral-900 uppercase whitespace-nowrap">
            AARON CLOTHING
          </span>
        </button>

        {/* Zone 2: Single-line Collection Navigation */}
        <nav
          aria-label="Primary Collections"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-2 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86D51] ${
                  isActive
                    ? 'text-[#C86D51]'
                    : 'text-neutral-700 hover:text-neutral-950'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2 bottom-0 h-[2px] bg-[#C86D51] transition-transform duration-150 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Utilities & Primary Bag Action */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-3 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
          >
            <User className="w-4 h-4" strokeWidth={1.75} />
            <span className="max-w-[110px] truncate">
              {customer ? customer.name.split(' ')[0] : 'Login / Register'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search catalog"
            className="inline-flex items-center justify-center w-10 h-10 text-neutral-800 hover:text-[#C86D51] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative inline-flex items-center justify-center w-10 h-10 text-neutral-800 hover:text-[#C86D51] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
            <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-semibold tabular-nums bg-[#C86D51] text-white rounded-full">
              {wishlistCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 text-neutral-800 hover:text-[#C86D51] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-semibold tabular-nums bg-neutral-900 text-white rounded-full">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86D51]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-3 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#C86D51] bg-neutral-50'
                    : 'text-neutral-800 hover:bg-neutral-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-3 py-3 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
              activePage === 'contact'
                ? 'text-[#C86D51] bg-neutral-50'
                : 'text-neutral-800 hover:bg-neutral-50'
            }`}
          >
            CONTACT US
          </button>
          <div className="pt-2 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full flex items-center gap-2 px-3 py-3 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
            >
              <User className="w-4 h-4" />
              <span>{customer ? `Account (${customer.name})` : 'Login / Register'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
