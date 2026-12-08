import { FormEvent, useEffect, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { COLLECTIONS, PRODUCTS, formatBDT } from '../data/catalog';
import { Product, ProductReview } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  reviews: ProductReview[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onAddReview: (productId: string, review: ProductReview) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  reviews,
  onClose,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onAddReview,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [openSection, setOpenSection] = useState<'care' | 'delivery' | null>('care');
  const [showReviewForm, setShowReviewForm] = useState(false);

  const [revAuthor, setRevAuthor] = useState('');
  const [revCity, setRevCity] = useState('Dhaka');
  const [revRating, setRevRating] = useState(5);
  const [revFit, setRevFit] = useState<'Runs Small' | 'True to Size' | 'Relaxed Fit'>('True to Size');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setQuantity(1);
      setShowSizeGuide(false);
      setShowReviewForm(false);
    }
  }, [product]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [product, onClose]);

  if (!product) return null;

  const collectionName = COLLECTIONS[product.collection]?.name || product.collection;
  const pairingItems = product.completeLookIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((item): item is Product => item !== undefined)
    .filter((item) => item.id !== product.id);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = () => {
    onAddToCart(product, selectedSize || product.sizes[0], quantity);
    onClose();
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    onAddReview(product.id, {
      id: `rev-${Date.now()}`,
      author: revAuthor.trim(),
      city: revCity.trim() || 'Dhaka',
      rating: revRating,
      fitFeedback: revFit,
      comment: revComment.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
    setRevAuthor('');
    setRevComment('');
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-30 w-10 h-10 flex items-center justify-center bg-white/95 hover:bg-neutral-100 text-neutral-800 border border-neutral-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="max-h-[92vh] overflow-y-auto">
        {/* Primary Split */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Visual */}
          <div className="md:col-span-6 bg-[#EFEFF1] aspect-[3/4] md:aspect-auto md:min-h-[540px] relative">
            <LookbookImage
              src={product.image}
              alt={product.title}
              objectPosition={product.imagePosition}
              fallbackTitle={product.title}
              fallbackColor={product.colorway.hex}
              className="w-full h-full"
            />
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-500 mb-2">
                <span>{collectionName}</span>
                <span aria-hidden="true">·</span>
                <span>{product.season}</span>
                <span aria-hidden="true">·</span>
                <span>{product.styleCode}</span>
              </div>

              <h2
                id="pdp-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-neutral-900 mb-2 pr-8"
              >
                {product.title}
              </h2>

              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xl font-semibold text-[#C86D51] tabular-nums">
                  {formatBDT(product.price)}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-neutral-600 tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#C86D51] fill-[#C86D51]" />
                  <span className="font-semibold text-neutral-900">{averageRating}</span>
                  <span>({reviews.length} review{reviews.length === 1 ? '' : 's'})</span>
                </div>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Specifications */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-neutral-200 mb-6 text-xs">
                <div>
                  <p className="text-neutral-400 uppercase tracking-wider mb-1">Colorway</p>
                  <p className="font-medium text-neutral-800 flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full border border-black/15 inline-block"
                      style={{ backgroundColor: product.colorway.hex }}
                    />
                    {product.colorway.name}
                  </p>
                </div>
                <div>
                  <p className="text-neutral-400 uppercase tracking-wider mb-1">Fit</p>
                  <p className="font-medium text-neutral-800">{product.fit}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-neutral-400 uppercase tracking-wider mb-1">Fabric</p>
                  <p className="font-medium text-neutral-800">{product.fabric}</p>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                    Select Size
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-[#C86D51] transition-colors"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-10 px-3 text-xs font-semibold border transition-colors ${
                          active
                            ? 'border-neutral-950 bg-neutral-950 text-white'
                            : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="mt-3 p-3 bg-neutral-50 border border-neutral-200 text-xs text-neutral-600">
                    <div className="grid grid-cols-4 font-semibold text-neutral-800 pb-1.5 mb-1.5 border-b border-neutral-200">
                      <span>Size</span>
                      <span>Chest (in)</span>
                      <span>Shoulder</span>
                      <span>Length</span>
                    </div>
                    <div className="grid grid-cols-4 tabular-nums py-0.5">
                      <span>S</span><span>38</span><span>17.0</span><span>27.0</span>
                    </div>
                    <div className="grid grid-cols-4 tabular-nums py-0.5">
                      <span>M</span><span>40</span><span>17.5</span><span>28.0</span>
                    </div>
                    <div className="grid grid-cols-4 tabular-nums py-0.5">
                      <span>L</span><span>42</span><span>18.5</span><span>29.0</span>
                    </div>
                    <div className="grid grid-cols-4 tabular-nums py-0.5">
                      <span>XL</span><span>44</span><span>19.5</span><span>30.0</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity + Buy Actions */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-neutral-300 h-12">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-10 h-full flex items-center justify-center text-neutral-700 hover:bg-neutral-100"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="flex-1 h-12 inline-flex items-center justify-center gap-2 bg-neutral-950 hover:bg-[#C86D51] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`w-12 h-12 flex items-center justify-center border transition-colors ${
                      isWishlisted
                        ? 'border-[#C86D51] text-[#C86D51] bg-[#C86D51]/5'
                        : 'border-neutral-300 text-neutral-700 hover:border-neutral-900'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isWishlisted ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <p className="text-[11px] text-neutral-500">
                  In stock · Cash on Delivery across Bangladesh · Free Dhaka shipping over ৳ 5,000
                </p>
              </div>

              {/* Fabric Care & Exchange Accordion */}
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-xs">
                <div>
                  <button
                    type="button"
                    aria-expanded={openSection === 'care'}
                    onClick={() =>
                      setOpenSection(openSection === 'care' ? null : 'care')
                    }
                    className="w-full py-3.5 flex items-center justify-between font-semibold uppercase tracking-wider text-neutral-800"
                  >
                    <span>Fabric & Garment Care</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openSection === 'care' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSection === 'care' && (
                    <ul className="pb-4 space-y-1.5 text-neutral-600 list-disc pl-4">
                      {product.careInstructions.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={openSection === 'delivery'}
                    onClick={() =>
                      setOpenSection(openSection === 'delivery' ? null : 'delivery')
                    }
                    className="w-full py-3.5 flex items-center justify-between font-semibold uppercase tracking-wider text-neutral-800"
                  >
                    <span>Delivery & 7-Day Size Exchange</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openSection === 'delivery' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openSection === 'delivery' && (
                    <p className="pb-4 text-neutral-600 leading-relaxed">
                      24–48h dispatch inside Dhaka (৳ 80, free over ৳ 5,000) and 3–5 days nationwide (৳ 150). Unworn pieces with original tags qualify for 7-day size exchange at Banani Road 11, Dhanmondi, or via courier.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Complete the Look + Customer Reviews */}
        <div className="border-t border-neutral-200 bg-[#F8F8F7] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Complete the Look */}
          {pairingItems.length > 0 && (
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C86D51] mb-1">
                Styling Notes
              </p>
              <h3 className="font-serif text-xl font-semibold text-neutral-900 mb-4">
                Complete the Look
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {pairingItems.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => onSelectProduct(pair)}
                    className="group text-left bg-white border border-neutral-200 p-2.5 hover:border-neutral-400 transition-colors"
                  >
                    <div className="aspect-[3/4] bg-[#EFEFF1] overflow-hidden mb-2.5">
                      <LookbookImage
                        src={pair.image}
                        alt={pair.title}
                        objectPosition={pair.imagePosition}
                        className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <p className="text-xs font-semibold text-neutral-900 truncate group-hover:text-[#C86D51]">
                      {pair.title}
                    </p>
                    <p className="text-xs text-neutral-600 tabular-nums mt-0.5">
                      {formatBDT(pair.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customer Reviews */}
          <div className={pairingItems.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C86D51] mb-1">
                  Client Feedback
                </p>
                <h3 className="font-serif text-xl font-semibold text-neutral-900">
                  Verified Reviews ({reviews.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-3.5 py-2 border border-neutral-300 bg-white hover:border-neutral-900 text-[11px] font-semibold uppercase tracking-wider text-neutral-800 transition-colors"
              >
                {showReviewForm ? 'Cancel' : 'Write a Review'}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="mb-5 p-4 bg-white border border-neutral-200 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={revAuthor}
                    onChange={(e) => setRevAuthor(e.target.value)}
                    placeholder="Your Name"
                    className="h-10 px-3 text-xs border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                  />
                  <input
                    type="text"
                    value={revCity}
                    onChange={(e) => setRevCity(e.target.value)}
                    placeholder="City (e.g. Dhaka)"
                    className="h-10 px-3 text-xs border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                  />
                  <select
                    value={revFit}
                    onChange={(e) =>
                      setRevFit(e.target.value as 'Runs Small' | 'True to Size' | 'Relaxed Fit')
                    }
                    className="h-10 px-3 text-xs border border-neutral-300 bg-white focus:outline-none focus:border-[#C86D51]"
                  >
                    <option value="True to Size">Fit: True to Size</option>
                    <option value="Relaxed Fit">Fit: Relaxed Fit</option>
                    <option value="Runs Small">Fit: Runs Small</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <span>Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= revRating
                            ? 'text-[#C86D51] fill-[#C86D51]'
                            : 'text-neutral-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <textarea
                  rows={2}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share your thoughts on fabric weight, stitching, and fit..."
                  className="w-full p-3 text-xs border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
                <button
                  type="submit"
                  className="h-9 px-5 bg-neutral-950 hover:bg-[#C86D51] text-white text-[11px] font-semibold uppercase tracking-wider transition-colors"
                >
                  Post Review
                </button>
              </form>
            )}

            {reviews.length === 0 ? (
              <div className="p-5 bg-white border border-neutral-200 text-sm text-neutral-500">
                No reviews yet for this piece. Be the first to share fit and fabric feedback.
              </div>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-white border border-neutral-200">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-neutral-900">
                          {rev.author}
                        </span>
                        <span className="text-[11px] text-neutral-400">· {rev.city}</span>
                        <span className="text-[11px] text-neutral-500">· {rev.fitFeedback}</span>
                      </div>
                      <span className="text-[11px] text-neutral-400 tabular-nums">
                        {rev.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < rev.rating
                              ? 'text-[#C86D51] fill-[#C86D51]'
                              : 'text-neutral-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
