import { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, formatBDT } from '../data/catalog';
import { Product } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onOpenProduct,
}: WishlistDrawerProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <h2 className="font-serif text-xl font-semibold text-neutral-900">
            Saved Wishlist ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 flex items-center justify-center text-neutral-600 hover:text-neutral-950"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <Heart className="w-10 h-10 text-neutral-300 mb-4" strokeWidth={1.25} />
            <p className="font-serif text-xl text-neutral-900 mb-2">
              No saved items yet
            </p>
            <p className="text-sm text-neutral-500 max-w-xs">
              Tap the heart icon on any piece to keep track of favorites across collections.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto divide-y divide-neutral-200 px-6">
            {savedProducts.map((product) => (
              <div key={product.id} className="py-5 flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(product);
                  }}
                  className="w-20 h-24 bg-[#EFEFF1] shrink-0 overflow-hidden"
                >
                  <LookbookImage
                    src={product.image}
                    alt={product.title}
                    objectPosition={product.imagePosition}
                    className="w-full h-full"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProduct(product);
                        }}
                        className="text-sm font-semibold text-neutral-900 hover:text-[#C86D51] truncate block text-left"
                      >
                        {product.title}
                      </button>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {product.styleCode} · {formatBDT(product.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.title} from wishlist`}
                      className="text-neutral-400 hover:text-neutral-900 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onMoveToBag(product)}
                    className="mt-3 inline-flex items-center justify-center gap-2 h-9 px-4 bg-neutral-950 hover:bg-[#C86D51] text-white text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors self-start"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
