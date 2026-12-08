import { FormEvent, useEffect, useState } from 'react';
import { LogOut, Package, User, X } from 'lucide-react';
import { formatBDT } from '../data/catalog';
import { CustomerProfile, OrderRecord } from '../types/store';

interface AuthModalProps {
  open: boolean;
  customer: CustomerProfile | null;
  orders: OrderRecord[];
  onClose: () => void;
  onLogin: (profile: CustomerProfile) => void;
  onLogout: () => void;
  onTrackOrder: (orderNumber: string) => void;
}

export function AuthModal({
  open,
  customer,
  orders,
  onClose,
  onLogin,
  onLogout,
  onTrackOrder,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin({
      name:
        mode === 'register' && name.trim()
          ? name.trim()
          : email.split('@')[0].replace(/[._-]/g, ' '),
      email: email.trim(),
      phone: phone.trim() || '+880 1700-000000',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Account"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-neutral-500 hover:text-neutral-950"
        >
          <X className="w-5 h-5" />
        </button>

        {customer ? (
          <div className="space-y-6">
            <div className="flex items-center gap-3.5 pb-5 border-b border-neutral-200">
              <div className="w-11 h-11 bg-neutral-950 text-white flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-neutral-900 capitalize">
                  {customer.name}
                </h2>
                <p className="text-xs text-neutral-500">{customer.email}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3 flex items-center gap-2">
                <Package className="w-3.5 h-3.5" />
                <span>Recent Orders ({orders.length})</span>
              </h3>
              {orders.length === 0 ? (
                <p className="text-sm text-neutral-500 py-4 bg-neutral-50 px-4 border border-neutral-200">
                  No orders placed yet in this browser.
                </p>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="p-3.5 border border-neutral-200 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-semibold text-neutral-900">
                        <span>Order #{order.orderNumber}</span>
                        <span className="tabular-nums">{formatBDT(order.total)}</span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <p className="text-neutral-500">
                          {order.createdAt} · {order.items.length} item(s)
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onTrackOrder(order.orderNumber);
                          }}
                          className="font-semibold text-[#C86D51] hover:underline uppercase tracking-wider"
                        >
                          Track →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full h-11 border border-neutral-300 hover:border-neutral-950 text-xs font-semibold tracking-[0.12em] uppercase text-neutral-800 flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-neutral-900 mb-1">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-xs text-neutral-500 mb-6">
              Save your Dhaka delivery details and track orders seamlessly.
            </p>

            <div className="grid grid-cols-2 border-b border-neutral-200 mb-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`pb-2.5 text-xs font-semibold tracking-[0.12em] uppercase border-b-2 transition-colors ${
                  mode === 'login'
                    ? 'border-[#C86D51] text-neutral-950'
                    : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`pb-2.5 text-xs font-semibold tracking-[0.12em] uppercase border-b-2 transition-colors ${
                  mode === 'register'
                    ? 'border-[#C86D51] text-neutral-950'
                    : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sadia Rahman"
                      className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="auth-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={4}
                  placeholder="••••••••"
                  className="w-full h-11 px-3.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-neutral-950 hover:bg-[#C86D51] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors mt-2"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
