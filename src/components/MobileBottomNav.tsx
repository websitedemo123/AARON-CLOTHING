import { Crown, Flower2, Shirt, Snowflake, Watch } from 'lucide-react';
import { ActivePage, CollectionId } from '../types/store';

interface MobileBottomNavProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

const MOBILE_NAV_ITEMS: Array<{
  id: CollectionId;
  label: string;
  Icon: typeof Shirt;
}> = [
  { id: 'east-end', label: 'East-End', Icon: Crown },
  { id: 'denimx', label: 'DenimX', Icon: Shirt },
  { id: 'iman', label: 'Iman', Icon: Watch },
  { id: 'alizeh', label: 'Alizeh', Icon: Snowflake },
  { id: 'inayat', label: 'Inayat', Icon: Flower2 },
];

export function MobileBottomNav({ activePage, onNavigate }: MobileBottomNavProps) {
  const handleSelect = (id: CollectionId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile Collection Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-14">
        {MOBILE_NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] px-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C86D51] ${
                isActive
                  ? 'text-[#C86D51]'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 inset-x-3 h-[2px] bg-[#C86D51] transition-transform duration-150 ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
              <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={isActive ? 2.1 : 1.75} />
              <span className="text-[10px] font-semibold tracking-[0.04em] uppercase whitespace-nowrap leading-none">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
