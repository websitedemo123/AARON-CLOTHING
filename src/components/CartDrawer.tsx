import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS, PROMO_CODES, formatBDT } from '../data/catalog';
import { CartItem, CustomerProfile, OrderRecord } from '../types/store';
import { LookbookImage } from './LookbookImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  customer: CustomerProfile | null;
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackOrder: (orderNumber: string) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const FREE_DHAKA_THRESHOLD = 5000;

export function CartDrawer({
  open,
  items,
  customer,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Dhaka');
  const [address, setAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState<'dhaka' | 'outside'>('dhaka');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'card'>('cod');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open) {
      setStep((prev) => (prev === 'confirmed' ? 'bag' : prev));
      if (customer) {
        setFullName((prev) => prev || customer.name);
        setPhone((prev) => prev || customer.phone);
      }
    }
  }, [open, customer]);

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

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );

  const activePromoConfig = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const promoEligible =
    activePromoConfig && subtotal >= activePromoConfig.minSubtotal;
  const discount =
    promoEligible && activePromoConfig
      ? activePromoConfig.type === 'percent'
        ? Math.round((subtotal * activePromoConfig.value) / 100)
        : Math.min(subtotal, activePromoConfig.value)
      : 0;

  const discountedSubtotal = Math.max(0, subtotal - discount);

  const deliveryFee =
    resolvedItems.length === 0
      ? 0
      : deliveryZone === 'dhaka'
      ? discountedSubtotal >= FREE_DHAKA_THRESHOLD
        ? 0
        : 80
      : 150;

  const total = discountedSubtotal + deliveryFee;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const rule = PROMO_CODES[code];
    if (!rule) {
      setPromoError('Invalid code. Try WINTER10 or AARON500.');
      return;
    }
    if (subtotal < rule.minSubtotal) {
      setPromoError(`Minimum order ${formatBDT(rule.minSubtotal)} required for ${code}.`);
      return;
    }
    setAppliedPromo(code);
    setPromoError(null);
    setPromoInput('');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) return;

    const order: OrderRecord = {
      orderNumber: `AC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      statusStep: 1,
      customerName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim() || 'Dhaka',
      deliveryZone,
      paymentMethod,
      promoCode: promoEligible ? appliedPromo || undefined : undefined,
      discount,
      items: resolvedItems.map((entry) => ({
        productId: entry.productId,
        title: entry.product.title,
        styleCode: entry.product.styleCode,
        size: entry.size,
        quantity: entry.quantity,
        unitPrice: entry.product.price,
      })),
      subtotal,
      deliveryFee,
      total,
    };

    onPlaceOrder(order);
    setConfirmedOrder(order);
    setAppliedPromo(null);
    setPromoError(null);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="p-1.5 -ml-1.5 text-neutral-600 hover:text-neutral-950"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-xl font-semibold text-neutral-900">
              {step === 'bag'
                ? 'Shopping Bag'
                : step === 'checkout'
                ? 'Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-neutral-600 hover:text-neutral-950"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-6 bg-[#F8F8F7] border border-neutral-200 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto mb-1" />
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-emerald-800">
                Preparing Shipment
              </p>
              <h3 className="font-serif text-2xl font-semibold text-neutral-900">
                Order #{confirmedOrder.orderNumber} Confirmed
              </h3>
              <p className="text-xs text-neutral-600">
                Placed on {confirmedOrder.createdAt} ·{' '}
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : confirmedOrder.paymentMethod === 'bkash'
                  ? 'bKash / Nagad'
                  : 'Card Payment'}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Delivery Details
              </p>
              <div className="p-4 border border-neutral-200 space-y-1 text-neutral-700">
                <p className="font-semibold text-neutral-900">{confirmedOrder.customerName}</p>
                <p className="tabular-nums">{confirmedOrder.phone}</p>
                <p>
                  {confirmedOrder.address}, {confirmedOrder.city}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Receipt Summary
              </p>
              <div className="border border-neutral-200 divide-y divide-neutral-200">
                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="p-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-medium text-neutral-900">{item.title}</p>
                      <p className="text-xs text-neutral-500">
                        {item.styleCode} · Size {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-neutral-900 tabular-nums shrink-0">
                      {formatBDT(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="p-3.5 space-y-1.5 bg-neutral-50 text-xs">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatBDT(confirmedOrder.subtotal)}</span>
                  </div>
                  {confirmedOrder.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo ({confirmedOrder.promoCode})</span>
                      <span className="tabular-nums">-{formatBDT(confirmedOrder.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {confirmedOrder.deliveryFee === 0
                        ? 'Free'
                        : formatBDT(confirmedOrder.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-neutral-900 pt-1.5 border-t border-neutral-200">
                    <span>Total</span>
                    <span className="tabular-nums">{formatBDT(confirmedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const num = confirmedOrder.orderNumber;
                  setStep('bag');
                  onClose();
                  onTrackOrder(num);
                }}
                className="w-full h-12 bg-[#C86D51] hover:bg-[#B2593E] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors"
              >
                Track Order Status
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full h-11 border border-neutral-300 hover:border-neutral-950 text-neutral-900 text-xs font-bold tracking-[0.14em] uppercase transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : resolvedItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-10 h-10 text-neutral-300 mb-4" strokeWidth={1.25} />
            <p className="font-serif text-xl text-neutral-900 mb-2">
              Your bag is empty
            </p>
            <p className="text-sm text-neutral-500 max-w-xs mb-6">
              Explore DenimX, Alizeh, Iman, Inayat, and East-End Wear to add pieces to your bag.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-neutral-950 text-white text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#C86D51] transition-colors"
            >
              Browse Collections
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-[#F8F8F7] border-b border-neutral-200 text-xs text-neutral-600">
              {discountedSubtotal >= FREE_DHAKA_THRESHOLD ? (
                <span className="font-medium text-emerald-800">
                  Unlocked complimentary Dhaka delivery.
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="font-semibold text-neutral-900 tabular-nums">
                    {formatBDT(FREE_DHAKA_THRESHOLD - discountedSubtotal)}
                  </strong>{' '}
                  more for free Dhaka delivery.
                </span>
              )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto divide-y divide-neutral-200 px-6">
              {resolvedItems.map(({ product, size, quantity }) => (
                <div key={`${product.id}-${size}`} className="py-5 flex gap-4">
                  <div className="w-20 h-24 bg-[#EFEFF1] shrink-0 overflow-hidden">
                    <LookbookImage
                      src={product.image}
                      alt={product.title}
                      objectPosition={product.imagePosition}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-neutral-900 truncate">
                          {product.title}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {product.styleCode} · Size {size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id, size)}
                        aria-label={`Remove ${product.title}`}
                        className="text-neutral-400 hover:text-neutral-900 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-neutral-300 h-8">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateQty(product.id, size, -1)}
                          className="w-7 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => onUpdateQty(product.id, size, 1)}
                          className="w-7 h-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-neutral-900 tabular-nums">
                        {formatBDT(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code & Footer */}
            <div className="p-6 border-t border-neutral-200 bg-white space-y-4">
              {/* Promo Input */}
              <div>
                {appliedPromo && promoEligible ? (
                  <div className="flex items-center justify-between px-3 py-2 bg-[#F8F8F7] border border-neutral-200 text-xs">
                    <span className="font-medium text-emerald-800 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      {appliedPromo} ({activePromoConfig?.label})
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="text-neutral-500 hover:text-neutral-950 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError(null);
                      }}
                      placeholder="Promo code (WINTER10)"
                      aria-label="Promo code"
                      className="flex-1 h-10 px-3 text-xs border border-neutral-300 uppercase placeholder:normal-case focus:outline-none focus:border-[#C86D51]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="h-10 px-4 border border-neutral-950 bg-neutral-950 text-white text-[11px] font-semibold uppercase tracking-wider hover:bg-[#C86D51] hover:border-[#C86D51] transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {promoError && (
                  <p className="text-[11px] text-red-700 mt-1.5">{promoError}</p>
                )}
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="font-medium text-neutral-900 tabular-nums">
                    {formatBDT(subtotal)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-xs text-emerald-700">
                    <span>Discount ({appliedPromo})</span>
                    <span className="tabular-nums">-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-neutral-900">Estimated Total</span>
                  <span className="text-base font-semibold text-neutral-900 tabular-nums">
                    {formatBDT(discountedSubtotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-neutral-950 hover:bg-[#C86D51] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nadia Chowdhury"
                  className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="co-zone"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    Delivery Zone
                  </label>
                  <select
                    id="co-zone"
                    value={deliveryZone}
                    onChange={(e) => setDeliveryZone(e.target.value as 'dhaka' | 'outside')}
                    className="w-full h-11 px-3 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#C86D51]"
                  >
                    <option value="dhaka">Inside Dhaka</option>
                    <option value="outside">Outside Dhaka</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="co-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                  >
                    Area / City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Banani, Dhaka"
                    className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="co-address"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Street Address
                </label>
                <textarea
                  id="co-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Apartment / Floor"
                  className="w-full p-3 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod', label: 'Cash on Delivery' },
                    { id: 'bkash', label: 'bKash / Nagad' },
                    { id: 'card', label: 'Card' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id as 'cod' | 'bkash' | 'card')}
                      className={`py-2.5 px-2 text-xs font-medium border text-center transition-colors ${
                        paymentMethod === opt.id
                          ? 'border-neutral-950 bg-neutral-950 text-white'
                          : 'border-neutral-300 text-neutral-700 hover:border-neutral-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-200 bg-neutral-50 space-y-3">
              <div className="space-y-1 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatBDT(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo ({appliedPromo})</span>
                    <span className="tabular-nums">-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Free' : formatBDT(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-neutral-900 pt-2 border-t border-neutral-200">
                  <span>Payable Total</span>
                  <span className="tabular-nums">{formatBDT(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-[#C86D51] hover:bg-[#B2593E] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors"
              >
                Confirm Order · {formatBDT(total)}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
