import { ActivePage } from '../types/store';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenTracking: () => void;
}

export function Footer({ onNavigate, onOpenTracking }: FooterProps) {
  const handleNav = (page: ActivePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#111113] text-neutral-300 border-t border-neutral-800 pb-16 lg:pb-0">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-neutral-800">
          {/* Brand Column */}
          <div>
            <p className="text-xs font-bold tracking-[0.26em] text-white uppercase mb-3">
              AARON CLOTHING
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Contemporary denim, tailored winter outerwear, and heritage festive wear crafted in Dhaka.
            </p>
          </div>

          {/* Collections Column */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-neutral-400 uppercase mb-4">
              Collections
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-xs tracking-[0.08em] uppercase">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('denimx')}
                  className="hover:text-white transition-colors"
                >
                  DenimX
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('alizeh')}
                  className="hover:text-white transition-colors"
                >
                  Alizeh
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('iman')}
                  className="hover:text-white transition-colors"
                >
                  Iman
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('inayat')}
                  className="hover:text-white transition-colors"
                >
                  Inayat
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('east-end')}
                  className="hover:text-white transition-colors"
                >
                  East-End Wear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Store & Service Column */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-neutral-400 uppercase mb-4">
              Flagship & Care
            </p>
            <p className="text-sm text-neutral-300 mb-1">
              House 42, Road 11, Banani, Dhaka 1213
            </p>
            <p className="text-xs text-neutral-400 mb-4 tabular-nums">
              Daily 10:30 AM — 9:30 PM · +880 1700-004820
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenTracking}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-[#E59277] hover:text-white transition-colors"
              >
                Track Order →
              </button>
              <button
                type="button"
                onClick={() => handleNav('contact')}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-300 hover:text-white transition-colors"
              >
                Showrooms →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Social & Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-[11px] font-medium tracking-[0.16em] uppercase text-neutral-400">
            <a
              href="#facebook"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href="#twitter"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="hover:text-white transition-colors"
            >
              Twitter
            </a>
            <a
              href="#instagram"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>

          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} Aaron Clothing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
