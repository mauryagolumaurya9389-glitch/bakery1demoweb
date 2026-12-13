import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CAKES_CATALOG, INITIAL_REVIEWS, MOOD_OPTIONS, calculateCakePrice } from './data/cakes';
import type {
  CakeProduct,
  CartItem,
  ContactInquiry,
  CustomCakeConfig,
  CustomerReview,
  DietaryOption,
  MoodId,
  OrderRecord,
  WeightOption,
} from './types/bakery';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MoodSection } from './components/MoodSection';
import { FeaturedAndCatalogSection } from './components/FeaturedAndCatalogSection';
import { CakeComesAliveSection } from './components/CakeComesAliveSection';
import { CakeDnaSection } from './components/CakeDnaSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FooterContactSection } from './components/FooterContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CakeCustomizerModal } from './components/CakeCustomizerModal';
import { CartAndCheckoutDrawer } from './components/CartAndCheckoutDrawer';
import { OrdersModal, SearchModal } from './components/SearchAndOrdersModals';

const STORAGE_CART_KEY = 'cake_atelier_cart_v1';
const STORAGE_ORDERS_KEY = 'cake_atelier_orders_v1';
const STORAGE_REVIEWS_KEY = 'cake_atelier_reviews_v1';
const STORAGE_INQUIRIES_KEY = 'cake_atelier_inquiries_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [heroCakeId, setHeroCakeId] = useState<string>('chocolate-truffle');
  const [featuredCakeId, setFeaturedCakeId] = useState<string>('chocolate-truffle');
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_CART_KEY, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_ORDERS_KEY, []));
  const [reviews, setReviews] = useState<CustomerReview[]>(() =>
    readStorage(STORAGE_REVIEWS_KEY, INITIAL_REVIEWS)
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    readStorage(STORAGE_INQUIRIES_KEY, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [detailCake, setDetailCake] = useState<CakeProduct | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customizerSeedCake, setCustomizerSeedCake] = useState<CakeProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // ignore quota errors
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore quota errors
    }
  }, [inquiries]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setIsOrdersOpen(false);
        setDetailCake(null);
        setCustomizerOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeHeroCake =
    CAKES_CATALOG.find((c) => c.id === heroCakeId) ?? CAKES_CATALOG[0];
  const featuredCake =
    CAKES_CATALOG.find((c) => c.id === featuredCakeId) ?? CAKES_CATALOG[0];

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function handleSelectHeroFlavor(cakeId: string) {
    setHeroCakeId(cakeId);
    setFeaturedCakeId(cakeId);
  }

  function handleSelectMood(moodId: MoodId | null) {
    setSelectedMood(moodId);
    if (moodId) {
      const moodObj = MOOD_OPTIONS.find((m) => m.id === moodId);
      if (moodObj) {
        setFeaturedCakeId(moodObj.recommendedCakeId);
      }
      const el = document.getElementById('cakes');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function handleAddToCart(
    cake: CakeProduct,
    weight: WeightOption,
    dietary: DietaryOption,
    quantity = 1,
    inscription?: string
  ) {
    const unitPrice = calculateCakePrice(cake.basePrice, weight, dietary);
    const cleanInscription = inscription?.trim() || '';
    const cartKey = `${cake.id}__${weight}__${dietary}__${cleanInscription}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: cake.id,
          name: cake.name,
          image: cake.image,
          accentTone: cake.accentTone,
          weight,
          dietary,
          unitPrice,
          quantity,
          inscription: cleanInscription || undefined,
        },
      ];
    });
    showToast(`${cake.name} (${weight}) added to your bag`);
  }

  function handleAddCustomCake(config: CustomCakeConfig, totalPrice: number) {
    const cartKey = `custom_${Date.now()}`;
    const customSummary = `${config.sponge} · ${config.filling} · ${config.frosting}`;
    setCart((prev) => [
      ...prev,
      {
        cartKey,
        productId: 'bespoke-cake',
        name: `Bespoke ${config.occasion} Cake`,
        image: '/assets/cakes/featured-truffle.jpg',
        accentTone: 'chocolate',
        weight: config.weight,
        dietary: config.dietary,
        unitPrice: totalPrice,
        quantity: 1,
        inscription: config.inscription || undefined,
        isCustom: true,
        customSummary,
      },
    ]);
    setIsCartOpen(true);
    showToast('Bespoke creation added to your bag');
  }

  function handleUpdateQuantity(cartKey: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(cartKey: string) {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }

  function handlePlaceOrder(
    orderInput: Omit<OrderRecord, 'orderNumber' | 'placedAt' | 'status'>
  ): OrderRecord {
    const orderNumber = `CAK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderRecord = {
      ...orderInput,
      orderNumber,
      placedAt: new Date().toISOString(),
      status: 'Confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  }

  function handleAddReview(reviewInput: Omit<CustomerReview, 'id' | 'date'>) {
    const newReview: CustomerReview = {
      ...reviewInput,
      id: `rev-${Date.now()}`,
      date: 'Dec 2026',
    };
    setReviews((prev) => [newReview, ...prev]);
  }

  function handleSubmitInquiry(inquiryInput: Omit<ContactInquiry, 'id' | 'submittedAt'>) {
    const record: ContactInquiry = {
      ...inquiryInput,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => [record, ...prev]);
  }

  function openCustomizer(seedCake?: CakeProduct) {
    setCustomizerSeedCake(seedCake ?? null);
    setCustomizerOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#26150E]">
      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        ordersCount={orders.length}
      />

      <main>
        <HeroSection
          activeCake={activeHeroCake}
          onSelectHeroFlavor={handleSelectHeroFlavor}
          onOpenProduct={(cake) => setDetailCake(cake)}
          onOpenCustomizer={() => openCustomizer()}
        />

        <MoodSection
          selectedMood={selectedMood}
          onSelectMood={handleSelectMood}
        />

        <FeaturedAndCatalogSection
          featuredCake={featuredCake}
          selectedMood={selectedMood}
          onClearMood={() => setSelectedMood(null)}
          onSelectFeaturedCake={(cake) => setFeaturedCakeId(cake.id)}
          onOpenProduct={(cake) => setDetailCake(cake)}
          onOpenCustomizer={(cake) => openCustomizer(cake)}
          onAddToCart={handleAddToCart}
        />

        <CakeComesAliveSection />

        <CakeDnaSection onOpenCustomizer={() => openCustomizer(featuredCake)} />

        <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />
      </main>

      <FooterContactSection
        onOpenCustomizer={() => openCustomizer()}
        onSubmitInquiry={handleSubmitInquiry}
      />

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal
        key={detailCake?.id ?? 'closed'}
        cake={detailCake}
        onClose={() => setDetailCake(null)}
        onAddToCart={handleAddToCart}
        onCustomizeCake={(cake) => openCustomizer(cake)}
      />

      <CakeCustomizerModal
        key={customizerOpen ? `open-${customizerSeedCake?.id ?? 'new'}` : 'closed'}
        isOpen={customizerOpen}
        initialCake={customizerSeedCake}
        onClose={() => setCustomizerOpen(false)}
        onAddCustomCake={handleAddCustomCake}
      />

      <CartAndCheckoutDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onOpenCustomizer={() => openCustomizer()}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCake={(cake) => {
          setFeaturedCakeId(cake.id);
          setDetailCake(cake);
        }}
      />

      <OrdersModal
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
      />

      {/* Subtle Floating Add-to-Bag Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-full border border-[#D5B387]/40 bg-[#26150E] px-5 py-3 text-xs font-medium text-[#FAF6F0] shadow-xl sm:right-6 sm:bottom-6"
        >
          <Check className="h-4 w-4 text-[#D5B387]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-1 font-semibold text-[#D5B387] underline underline-offset-2"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
