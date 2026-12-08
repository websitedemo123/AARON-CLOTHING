/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { CollectionPage } from './components/CollectionPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeShowcase } from './components/HomeShowcase';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { SnowfallBubbles } from './components/SnowfallBubbles';
import { SupportFloatingHub } from './components/SupportFloatingHub';
import { WishlistDrawer } from './components/WishlistDrawer';
import { INITIAL_REVIEWS } from './data/catalog';
import {
  ActivePage,
  CartItem,
  CustomerProfile,
  OrderRecord,
  Product,
  ProductReview,
} from './types/store';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [cart, setCart] = useState<CartItem[]>(() => readStored('aaron_cart', []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStored('aaron_wishlist', [])
  );
  const [customer, setCustomer] = useState<CustomerProfile | null>(() =>
    readStored('aaron_customer', null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStored('aaron_orders', [])
  );
  const [reviewsByProduct, setReviewsByProduct] = useState<
    Record<string, ProductReview[]>
  >(() => readStored('aaron_reviews', INITIAL_REVIEWS));

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [trackingOrderNumber, setTrackingOrderNumber] = useState<string | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('aaron_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aaron_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (customer) {
      localStorage.setItem('aaron_customer', JSON.stringify(customer));
    } else {
      localStorage.removeItem('aaron_customer');
    }
  }, [customer]);

  useEffect(() => {
    localStorage.setItem('aaron_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aaron_reviews', JSON.stringify(reviewsByProduct));
  }, [reviewsByProduct]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, size: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId: product.id, size, quantity }];
    });
    setToastMessage(`Added ${product.title} (${size}) to bag`);
  };

  const handleQuickAdd = (product: Product, size: string) => {
    handleAddToCart(product, size, 1);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleMoveWishlistToBag = (product: Product) => {
    const defaultSize = product.sizes[1] || product.sizes[0];
    handleAddToCart(product, defaultSize, 1);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    setReviewsByProduct((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
  };

  const handleOpenTracking = (orderNumber?: string) => {
    setTrackingOrderNumber(orderNumber || null);
    setTrackingOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SnowfallBubbles />

      <AnnouncementBar />

      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        customer={customer}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <div className="flex-1">
        {activePage === 'home' ? (
          <HomeShowcase
            onSelectCollection={(col) => handleNavigate(col)}
            onOpenProduct={(product) => setSelectedProduct(product)}
          />
        ) : activePage === 'contact' ? (
          <ContactPage />
        ) : (
          <CollectionPage
            collectionId={activePage}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenProduct={(product) => setSelectedProduct(product)}
            onQuickAdd={handleQuickAdd}
          />
        )}
      </div>

      <Footer
        onNavigate={handleNavigate}
        onOpenTracking={() => handleOpenTracking()}
      />

      <SupportFloatingHub />

      <MobileBottomNav activePage={activePage} onNavigate={handleNavigate} />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        reviews={selectedProduct ? reviewsByProduct[selectedProduct.id] || [] : []}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        onAddReview={handleAddReview}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        customer={customer}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={(orderNumber) => handleOpenTracking(orderNumber)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={handleMoveWishlistToBag}
        onOpenProduct={(product) => setSelectedProduct(product)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProduct={(product) => setSelectedProduct(product)}
      />

      <AuthModal
        open={authOpen}
        customer={customer}
        orders={orders}
        onClose={() => setAuthOpen(false)}
        onLogin={(profile) => setCustomer(profile)}
        onLogout={() => setCustomer(null)}
        onTrackOrder={(orderNumber) => handleOpenTracking(orderNumber)}
      />

      <OrderTrackingModal
        open={trackingOpen}
        initialOrderNumber={trackingOrderNumber}
        orders={orders}
        onClose={() => setTrackingOpen(false)}
      />

      {/* Non-intrusive Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-5 left-4 lg:left-5 z-40 bg-neutral-950 text-white px-4 py-3 text-xs font-medium shadow-lg flex items-center gap-4"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#E69A7B] font-semibold uppercase tracking-wider hover:underline whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
