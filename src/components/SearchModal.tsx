import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, formatBDT } from '../data/catalog';
import { Product } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
}

export function SearchModal({ open, onClose, onOpenProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) => {
      const colName = COLLECTIONS[p.collection]?.name.toLowerCase() || '';
      return (
        p.title.toLowerCase().includes(q) ||
        p.styleCode.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colorway.name.toLowerCase().includes(q) ||
        colName.includes(q)
      );
    });
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 h-14 border-b border-neutral-200">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jackets, shrugs, punjabis, style codes (e.g. MWJ803A)..."
            className="flex-1 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 text-neutral-500 hover:text-neutral-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-5">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-400 mb-3">
            {query.trim()
              ? `${results.length} matching item${results.length === 1 ? '' : 's'}`
              : 'Popular Pieces'}
          </p>

          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">
              No pieces found for "{query}". Try Denim, Suede, Shrug, or Punjabi.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(product);
                  }}
                  className="flex items-center gap-3.5 p-2 hover:bg-neutral-50 text-left transition-colors"
                >
                  <div className="w-14 h-16 bg-[#EFEFF1] shrink-0 overflow-hidden">
                    <LookbookImage
                      src={product.image}
                      alt={product.title}
                      objectPosition={product.imagePosition}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                      {COLLECTIONS[product.collection]?.name} · {product.styleCode}
                    </p>
                    <p className="text-sm font-semibold text-neutral-900 truncate">
                      {product.title}
                    </p>
                    <p className="text-xs font-medium text-[#C86D51] tabular-nums mt-0.5">
                      {formatBDT(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
