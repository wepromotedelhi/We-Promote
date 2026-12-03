import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { InfoDocumentModal } from './components/InfoDocumentModal';
import { Navbar } from './components/Navbar';
import { OrderLookupModal } from './components/OrderLookupModal';
import { PackageCatalog } from './components/PackageCatalog';
import { PackageDetailModal } from './components/PackageDetailModal';
import { ReviewsAndClientsSection } from './components/ReviewsAndClientsSection';
import { SampleVideoSection } from './components/SampleVideoSection';
import {
  CartItem,
  InfoDocumentKey,
  LanguageCode,
  PackageVariant,
  PlacedOrder,
  ServicePackage,
} from './types/store';

const STORAGE_CART_KEY = 'wepromote_cart_v1';
const STORAGE_COUPON_KEY = 'wepromote_coupon_v1';
const STORAGE_ORDERS_KEY = 'wepromote_orders_v1';
const STORAGE_LANG_KEY = 'wepromote_lang_v1';

const INITIAL_CART: CartItem[] = [
  {
    cartItemId: 'whatsapp-story-promo__wa-story-std',
    packageId: 'whatsapp-story-promo',
    packageTitle: 'WhatsApp Story Promotion',
    category: 'WhatsApp',
    variantId: 'wa-story-std',
    variantLabel: 'Standard Story Broadcast (24h)',
    unitPrice: 750,
    quantity: 1,
  },
  {
    cartItemId: 'yt-sub-pack__yt-sub-250',
    packageId: 'yt-sub-pack',
    packageTitle: 'YouTube Subscriber Package',
    category: 'Social Media',
    variantId: 'yt-sub-250',
    variantLabel: '250 Channel Subscribers',
    unitPrice: 495,
    quantity: 1,
  },
  {
    cartItemId: 'ig-views-reels__ig-views-25k',
    packageId: 'ig-views-reels',
    packageTitle: 'Instagram Views Videos | Reels | IGTV',
    category: 'Instagram',
    variantId: 'ig-views-25k',
    variantLabel: '25,000 Reels Views',
    unitPrice: 429,
    quantity: 1,
  },
];

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_CART;
  });

  const [placedOrders, setPlacedOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  });

  const [couponCode, setCouponCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_COUPON_KEY);
    } catch {
      return null;
    }
  });

  const [promoBannerVisible, setPromoBannerVisible] = useState(true);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [orderLookupOpen, setOrderLookupOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [activeDocKey, setActiveDocKey] = useState<InfoDocumentKey | null>(null);
  const [prefilledTopic, setPrefilledTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(placedOrders));
    } catch {
      // Ignore storage quota issues
    }
  }, [placedOrders]);

  useEffect(() => {
    try {
      if (couponCode) {
        localStorage.setItem(STORAGE_COUPON_KEY, couponCode);
      } else {
        localStorage.removeItem(STORAGE_COUPON_KEY);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [couponCode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleAddToCart = (
    pkg: ServicePackage,
    variant: PackageVariant,
    quantity: number,
    targetHandle: string
  ) => {
    const itemKey = `${pkg.id}__${variant.id}__${targetHandle.toLowerCase()}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartItemId === itemKey);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === itemKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId: itemKey,
          packageId: pkg.id,
          packageTitle: pkg.title,
          category: pkg.category,
          variantId: variant.id,
          variantLabel: variant.label,
          unitPrice: variant.price,
          quantity,
          targetHandle: targetHandle || undefined,
        },
      ];
    });
    showToast(`Added ${pkg.title} (${variant.label}) to cart`);
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleApplyCoupon = (code: string): boolean => {
    if (code.trim().toUpperCase() === 'FIRST100') {
      setCouponCode('FIRST100');
      showToast('Coupon FIRST100 applied — 10% discount active');
      return true;
    }
    return false;
  };

  const handleOrderPlaced = (order: PlacedOrder) => {
    setPlacedOrders((prev) => [order, ...prev]);
    showToast(`Order #${order.orderId} confirmed`);
  };

  const handleJumpToEnquiry = (topic: string) => {
    setActiveDocKey(null);
    setPrefilledTopic(topic);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const cartDiscount = couponCode === 'FIRST100' ? cartSubtotal * 0.1 : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar
        language={language}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartDrawerOpen(true)}
        promoBannerVisible={promoBannerVisible}
        onDismissPromo={() => setPromoBannerVisible(false)}
        onApplyFirst100={() => handleApplyCoupon('FIRST100')}
        couponApplied={couponCode === 'FIRST100'}
      />

      <main>
        <HeroSection language={language} onBrowsePackages={scrollToShop} />
        <PackageCatalog
          language={language}
          onSelectPackage={(pkg) => setSelectedPackage(pkg)}
        />
        <SampleVideoSection onSelectPackage={(pkg) => setSelectedPackage(pkg)} />
        <ReviewsAndClientsSection />
        <ContactAndFooter
          language={language}
          onChangeLanguage={setLanguage}
          onOpenDocument={(doc) => setActiveDocKey(doc)}
          onOpenOrderLookup={() => setOrderLookupOpen(true)}
          prefilledTopic={prefilledTopic}
        />
      </main>

      <PackageDetailModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        couponCode={couponCode}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setCouponCode(null)}
        onOrderPlaced={handleOrderPlaced}
      />

      <OrderLookupModal
        open={orderLookupOpen}
        onClose={() => setOrderLookupOpen(false)}
        orders={placedOrders}
      />

      <InfoDocumentModal
        docKey={activeDocKey}
        onClose={() => setActiveDocKey(null)}
        onJumpToEnquiry={handleJumpToEnquiry}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
