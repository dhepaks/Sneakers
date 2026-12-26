import React, { useCallback, useEffect, useState } from 'react';
import {
  COLOR_OPTIONS,
  PRODUCT,
  PRODUCT_IMAGES,
} from './data/product';
import { Navbar } from './components/Navbar';
import { HeroProductSection } from './components/HeroProductSection';
import { HighlightsSection } from './components/HighlightsSection';
import { EditorialSection } from './components/EditorialSection';
import { DetailsSection } from './components/DetailsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { PolicyModal, PolicyType } from './components/PolicyModal';

const CART_STORAGE_KEY = 'northline_demo_bag_v1';

export default function App() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedColorId, setSelectedColorId] = useState(PRODUCT.defaultColorId);
  const [selectedSize, setSelectedSize] = useState('10');
  const [quantity, setQuantity] = useState(1);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [openInDemoCheckout, setOpenInDemoCheckout] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);
  const [recentlyAdded, setRecentlyAdded] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!recentlyAdded) return;
    const timer = window.setTimeout(() => setRecentlyAdded(false), 4500);
    return () => window.clearTimeout(timer);
  }, [recentlyAdded]);

  const addItemToCart = useCallback(
    (qtyToAdd: number) => {
      const color =
        COLOR_OPTIONS.find((c) => c.id === selectedColorId) ?? COLOR_OPTIONS[0];
      if (!color.available) return;

      const key = `${color.id}-${selectedSize}`;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(20, item.quantity + qtyToAdd) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productName: PRODUCT.name,
            colorId: color.id,
            colorName: color.name,
            size: selectedSize,
            price: PRODUCT.price,
            quantity: qtyToAdd,
            imageSrc: PRODUCT_IMAGES[0].src,
            imageAlt: PRODUCT_IMAGES[0].alt,
          },
        ];
      });
    },
    [selectedColorId, selectedSize]
  );

  const handleAddToBag = () => {
    addItemToCart(quantity);
    setRecentlyAdded(true);
    setOpenInDemoCheckout(false);
    setCartOpen(true);
  };

  const handleExpressCheckout = () => {
    addItemToCart(quantity);
    setRecentlyAdded(true);
    setOpenInDemoCheckout(true);
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToStory = () => {
    document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top" className="min-h-screen bg-[#F7F5F0] text-[#1F2421]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => {
          setOpenInDemoCheckout(false);
          setCartOpen(true);
        }}
        onOpenContact={() => setActivePolicy('contact')}
        onOpenStory={scrollToStory}
      />

      <main>
        <HeroProductSection
          selectedImageIndex={selectedImageIndex}
          onSelectImageIndex={setSelectedImageIndex}
          onOpenLightbox={setLightboxIndex}
          selectedColorId={selectedColorId}
          onSelectColorId={setSelectedColorId}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          quantity={quantity}
          onChangeQuantity={setQuantity}
          onAddToBag={handleAddToBag}
          onExpressCheckout={handleExpressCheckout}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
          recentlyAdded={recentlyAdded}
          onOpenCart={() => {
            setOpenInDemoCheckout(false);
            setCartOpen(true);
          }}
        />

        <HighlightsSection />

        <EditorialSection
          onOpenLightbox={setLightboxIndex}
          onScrollToShop={scrollToShop}
        />

        <DetailsSection onOpenLightbox={setLightboxIndex} />

        <ReviewsSection />

        <FaqSection />
      </main>

      <Footer onOpenPolicy={setActivePolicy} />

      <Lightbox
        images={PRODUCT_IMAGES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => {
          setLightboxIndex(idx);
          setSelectedImageIndex(idx);
        }}
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        onClose={() => setSizeGuideOpen(false)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        openInDemoCheckout={openInDemoCheckout}
        onResetDemoFlag={() => setOpenInDemoCheckout(false)}
      />

      <PolicyModal
        activePolicy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
