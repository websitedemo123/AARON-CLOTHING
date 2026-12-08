import { FormEvent, useEffect, useState } from 'react';
import { Check, Package, Search, Truck, X } from 'lucide-react';
import { formatBDT } from '../data/catalog';
import { OrderRecord } from '../types/store';

interface OrderTrackingModalProps {
  open: boolean;
  initialOrderNumber?: string | null;
  orders: OrderRecord[];
  onClose: () => void;
}

const SAMPLE_ORDER: OrderRecord = {
  orderNumber: 'AC-2048',
  createdAt: '06 Dec 2026',
  statusStep: 3,
  customerName: 'Nadia Chowdhury',
  phone: '+880 1711-002940',
  address: 'House 14, Road 6, Gulshan 1',
  city: 'Dhaka',
  deliveryZone: 'dhaka',
  paymentMethod: 'cod',
  promoCode: 'WINTER10',
  discount: 340,
  items: [
    {
      productId: 'az-alz1601',
      title: 'Ladies Cream Embroidered Shrug',
      styleCode: 'ALZ1601',
      size: 'M',
      quantity: 1,
      unitPrice: 1850,
    },
    {
      productId: 'dx-mwj803a',
      title: 'Men\'s Wine Twill Jacket',
      styleCode: 'MWJ803A',
      size: 'L',
      quantity: 1,
      unitPrice: 1550,
    },
  ],
  subtotal: 3400,
  deliveryFee: 80,
  total: 3140,
};

const TRACK_STEPS = [
  { step: 1, label: 'Order Confirmed', note: 'Order verified by Dhaka studio desk' },
  { step: 2, label: 'Quality Check & Packed', note: 'Steamed, tagged, and sealed' },
  { step: 3, label: 'Dispatched via Courier', note: 'In transit with Steadfast / Pathao' },
  { step: 4, label: 'Out for Delivery', note: 'Courier arriving today' },
];

export function OrderTrackingModal({
  open,
  initialOrderNumber,
  orders,
  onClose,
}: OrderTrackingModalProps) {
  const [query, setQuery] = useState('');
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  const allOrders = [
    ...orders,
    ...(orders.some((o) => o.orderNumber === SAMPLE_ORDER.orderNumber)
      ? []
      : [SAMPLE_ORDER]),
  ];

  useEffect(() => {
    if (open) {
      if (initialOrderNumber) {
        setQuery(initialOrderNumber);
        const match = allOrders.find(
          (o) =>
            o.orderNumber.toUpperCase() ===
            initialOrderNumber.replace('#', '').trim().toUpperCase()
        );
        setActiveOrder(match || orders[0] || SAMPLE_ORDER);
        setNotFound(false);
      } else {
        const latest = orders[0] || SAMPLE_ORDER;
        setQuery(latest.orderNumber);
        setActiveOrder(latest);
        setNotFound(false);
      }
    }
  }, [open, initialOrderNumber]);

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

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = query.replace('#', '').trim().toUpperCase();
    const match = allOrders.find((o) => o.orderNumber.toUpperCase() === cleaned);
    if (match) {
      setActiveOrder(match);
      setNotFound(false);
    } else {
      setActiveOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Track Order"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order tracking"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-neutral-500 hover:text-neutral-950"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C86D51] mb-1">
            Shipment Status
          </p>
          <h2 className="font-serif text-2xl font-semibold text-neutral-900">
            Track Your Order
          </h2>
        </div>

        <form onSubmit={handleLookup} className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. AC-2048)"
              className="w-full h-11 pl-10 pr-3 text-sm border border-neutral-300 uppercase placeholder:normal-case focus:outline-none focus:border-[#C86D51]"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-5 bg-neutral-950 hover:bg-[#C86D51] text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors"
          >
            Track
          </button>
        </form>

        {/* Quick Select Recent / Sample Orders */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
          <span className="text-neutral-500">Quick select:</span>
          {allOrders.slice(0, 3).map((ord) => (
            <button
              key={ord.orderNumber}
              type="button"
              onClick={() => {
                setQuery(ord.orderNumber);
                setActiveOrder(ord);
                setNotFound(false);
              }}
              className={`px-2.5 py-1 border text-xs font-medium tabular-nums transition-colors ${
                activeOrder?.orderNumber === ord.orderNumber
                  ? 'border-neutral-950 bg-neutral-950 text-white'
                  : 'border-neutral-300 text-neutral-700 hover:border-neutral-900'
              }`}
            >
              #{ord.orderNumber}
            </button>
          ))}
        </div>

        {notFound ? (
          <div className="p-6 bg-neutral-50 border border-neutral-200 text-center text-sm text-neutral-600">
            No order found matching "{query}". Check your confirmation receipt or select a sample order above.
          </div>
        ) : (
          activeOrder && (
            <div className="space-y-6">
              {/* Summary Strip */}
              <div className="p-4 bg-[#F8F8F7] border border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-neutral-900 text-sm">
                    Order #{activeOrder.orderNumber}
                  </p>
                  <p className="text-neutral-500 mt-0.5">
                    Placed {activeOrder.createdAt} · {activeOrder.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neutral-900 tabular-nums text-sm">
                    {formatBDT(activeOrder.total)}
                  </p>
                  <p className="text-neutral-500 mt-0.5 uppercase">
                    {activeOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : activeOrder.paymentMethod}
                  </p>
                </div>
              </div>

              {/* 4-Step Milestone Timeline */}
              <div className="space-y-4">
                {TRACK_STEPS.map((item) => {
                  const completed = activeOrder.statusStep >= item.step;
                  const current = activeOrder.statusStep === item.step;
                  return (
                    <div key={item.step} className="flex items-start gap-3.5">
                      <div
                        className={`w-7 h-7 flex items-center justify-center border shrink-0 mt-0.5 ${
                          completed
                            ? 'bg-[#C86D51] border-[#C86D51] text-white'
                            : 'bg-white border-neutral-300 text-neutral-400'
                        }`}
                      >
                        {item.step === 3 ? (
                          <Truck className="w-3.5 h-3.5" />
                        ) : completed ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Package className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div className="flex-1 pb-3 border-b border-neutral-100 last:border-b-0">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              completed ? 'text-neutral-900' : 'text-neutral-400'
                            }`}
                          >
                            {item.label}
                          </p>
                          {current && (
                            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#C86D51]">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-500 mt-0.5">{item.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Items */}
              <div className="border-t border-neutral-200 pt-4 space-y-2 text-xs">
                <p className="font-semibold uppercase tracking-wider text-neutral-500">
                  Items in Shipment
                </p>
                {activeOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex justify-between text-neutral-700"
                  >
                    <span>
                      {item.title} ({item.size}) × {item.quantity}
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatBDT(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
